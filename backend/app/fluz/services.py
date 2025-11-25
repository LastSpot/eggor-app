from fastapi import HTTPException

from app.core.config import settings
from app.core.graphql_client import GraphQLClient


class FluzServices:
	def __init__(self):
		if settings.app_environment == 'prod':
			endpoint = 'https://transactional-graph.fluzapp.com/api/v1/graphql'
			api_key = settings.fluz_api_key
			user_id = settings.fluz_user_id
			business_account_id = settings.fluz_business_account_id
		else:
			endpoint = 'https://transactional-graph.staging.fluzapp.com/api/v1/graphql'
			api_key = settings.test_fluz_api_key
			user_id = settings.test_fluz_user_id
			business_account_id = settings.test_fluz_business_account_id
		headers = {
			'Authorization': f'Basic {api_key}',
			'Content-Type': 'application/json',
		}
		self.graphql_client = GraphQLClient(endpoint=endpoint, headers=headers)
		self.scopes = [
			'LIST_OFFERS',
		]
		self.user_id = user_id
		self.business_account_id = business_account_id

	async def get_user_access_token(self):
		query = """
			mutation generateUserAccessToken(
				$userId: UUID!,
				$accountId: UUID!,
				$scopes: [ScopeType!]!,
				$seatId: UUID
			) {
				generateUserAccessToken(
					userId: $userId,
					accountId: $accountId,
					scopes: $scopes,
					seatId: $seatId
				) {
					token
					scopes
				}
			}
		"""
		variables = {
			'userId': self.user_id,
			'accountId': self.business_account_id,
			'scopes': self.scopes,
		}
		data = await self.graphql_client.query(query, variables)
		if 'errors' in data:
			raise HTTPException(
				status_code=400,
				detail=f'Error in get user access token: {data["errors"]}',
			)

		return data['data']['generateUserAccessToken']['token']

	async def show_merchant_catalog(self, limit: int = 100, offset: int = 0):
		query = """
			query GetMerchantCatalogBasic(
				$paginate: OffsetInput,
				$offerTypes: OfferTypesInput,
				$filterBy: FilterByInput
			) {
				getMerchants (
					paginate: $paginate,
					offerTypes: $offerTypes,
					filterBy: $filterBy
				) {
					merchantId
					name
					slug
					# offers {
					# 	offeringMerchantId
					# 	offerId
					# 	type
					# }
				}
			}
		"""
		variables = {
			'paginate': {'limit': limit, 'offset': offset},
			'offerTypes': {'giftCardOffer': True, 'cardLinkedOffer': False},
		}
		user_access_token = await self.get_user_access_token()
		headers = {
			'Authorization': f'Bearer {user_access_token}',
			'Content-Type': 'application/json',
		}
		data = await self.graphql_client.query(query, variables, headers)
		if 'errors' in data:
			raise HTTPException(
				status_code=400,
				detail=f'Error in show merchant catalog: {data["errors"]}',
			)

		return data

	async def show_merchant_catalog_all(
		self, page_limit: int = 100, start_offset: int = 0, max_pages: int = 1000
	):
		all_merchants = []
		offset = start_offset
		pages = 0

		while True:
			payload = await self.show_merchant_catalog(limit=page_limit, offset=offset)
			merchants = (
				payload.get('data', {}).get('getMerchants', [])
				if isinstance(payload, dict)
				else []
			)
			if not merchants:
				break
			all_merchants.extend(merchants)
			pages += 1
			if len(merchants) < page_limit or pages >= max_pages:
				break
			offset += page_limit

		return all_merchants

	async def get_variable_gift_card_offers(self, merchant_name: str):
		query = """
			query GetGiftCardMerchants (
				$name: String,
				$paginate: OffsetInput,
				$offerTypes: OfferTypesInput
			) {
				getMerchants (
					name: $name,
					paginate: $paginate,
					offerTypes: $offerTypes
				) {
					merchantId
					name
					slug
					offers {
						offerId
						type
						denominationsType
						offerRates {
							denominations
							allowedPaymentMethods
						}
						stockInfo {
							... on StockInfoVariableType {
								__typename
								description
								maxDenomination
								minDenomination
							}
						}
					}
					
				}
			}
		"""
		variables = {
			'name': merchant_name,
			'paginate': {'limit': 20, 'offset': 0},
			'offerTypes': {'giftCardOffer': True, 'cardLinkedOffer': False},
		}
		user_access_token = await self.get_user_access_token()
		headers = {
			'Authorization': f'Bearer {user_access_token}',
			'Content-Type': 'application/json',
		}
		data = await self.graphql_client.query(query, variables, headers)
		if 'errors' in data:
			raise HTTPException(
				status_code=400,
				detail=f'Error in get gift card offers: {data["errors"]}',
			)

		filtered_offers = None
		for offer in data['data']['getMerchants'][0]['offers']:
			if offer['denominationsType'] == 'VARIABLE':
				filtered_offers = offer
				break

		return filtered_offers
