import logging

from fastapi import HTTPException
from plaid.model.accounts_get_request import AccountsGetRequest
from plaid.model.country_code import CountryCode
from plaid.model.institutions_get_by_id_request import InstitutionsGetByIdRequest
from plaid.model.item_get_request import ItemGetRequest
from plaid.model.item_public_token_exchange_request import (
	ItemPublicTokenExchangeRequest,
)
from plaid.model.item_remove_request import ItemRemoveRequest
from plaid.model.link_token_create_request import LinkTokenCreateRequest
from plaid.model.link_token_create_request_user import LinkTokenCreateRequestUser
from plaid.model.products import Products
from plaid.model.transactions_sync_request import TransactionsSyncRequest

from app.core.config import settings
from app.core.plaid import plaid_client
from app.core.security import decrypt_data, encrypt_data
from app.core.supabase import user_supabase_client


logger = logging.getLogger(__name__)


def get_plaid_items_table():
	if settings.app_environment == 'dev':
		return 'dev_plaid_items'
	else:
		return 'plaid_items'


def print_dev_data(data: str):
	if settings.app_environment == 'dev':
		print('--------------------------------')
		print(data)
		print('--------------------------------')


async def create_link_token(user_id: str, plaid_access_token: str = None):
	user_model = LinkTokenCreateRequestUser(client_user_id=str(user_id))

	# Base parameters for the Plaid link token creation.
	request = LinkTokenCreateRequest(
		user=user_model,
		client_name='Eggor',
		country_codes=[CountryCode('US')],
		language='en',
		redirect_uri='https://web.eggor.app/plaid-redirect',
	)

	# If an access_token is provided, we are in "update mode".
	# Plaid's API requires that 'products' and 'country_codes' are not sent in update mode.
	if plaid_access_token:
		request.access_token = plaid_access_token
	# If no access_token is provided, we are in "create mode".
	else:
		request.products = [
			# Products('auth'),
			Products('transactions'),
		]  # TODO: Add Transfer
		if settings.app_environment == 'dev':
			request.webhook = 'https://honest-publicly-corgi.ngrok-free.app/transactions/log'  # TODO: update webhook
		else:
			request.webhook = 'https://api.eggor.app/transactions/log'

	try:
		response = plaid_client.link_token_create(request)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create link token service: {str(e)}'
		)


async def success_link(user_id: str, institution_id: str, public_token: str):
	response = (
		user_supabase_client.table(get_plaid_items_table())
		.select('id')
		.eq('user_id', user_id)
		.eq('institution_id', institution_id)
		.execute()
	)
	if not response.data:
		exchange_response = await exchange_public_token(user_id, public_token)

		return {
			'message': f'Item with id {exchange_response["item_id"]} linked successfully for user with id {user_id}'
		}
	else:
		return {'message': 'Item already exists'}


async def exchange_public_token(user_id: str, public_token: str):
	try:
		# Exchange public token for access token
		exchange_request = ItemPublicTokenExchangeRequest(public_token=public_token)
		exchange_response = plaid_client.item_public_token_exchange(exchange_request)

		# Get item details
		item_response = await get_item(exchange_response.access_token)

		# Get institution details
		institution_response = await get_institution(item_response.item.institution_id)

		# Initiate transactions sync
		transactions_response = await transactions_sync(exchange_response.access_token)

		# Store item details in Supabase
		await insert_item(
			user_id=user_id,
			access_token=exchange_response.access_token,
			item_id=item_response.item.item_id,
			institution_id=item_response.item.institution_id,
			institution_name=institution_response.institution.name,
			institution_logo=institution_response.institution.logo,
			institution_color=institution_response.institution.primary_color,
			cursor=transactions_response.next_cursor,
		)

		return {'item_id': item_response.item.item_id}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in exchange public token service: {str(e)}'
		)


async def get_item(access_token: str):
	try:
		request = ItemGetRequest(access_token=access_token)
		response = plaid_client.item_get(request)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get item service: {str(e)}'
		)


async def get_institution(id: str):
	try:
		request = InstitutionsGetByIdRequest(
			institution_id=id,
			country_codes=[CountryCode('US')],
			options={'include_optional_metadata': True},
		)
		response = plaid_client.institutions_get_by_id(request)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get institution service: {str(e)}'
		)


async def get_accounts(user_id: str):
	try:
		items_response = (
			user_supabase_client.table(get_plaid_items_table())
			.select(
				'institution_id, institution_name, institution_logo, institution_color, access_token'
			)
			.eq('user_id', user_id)
			.execute()
		)

		if not items_response.data:
			return []

		data = items_response.data

		for item in data:
			access_token = decrypt_data(item['access_token'])
			request = AccountsGetRequest(access_token=access_token)

			response = plaid_client.accounts_get(request)
			print_dev_data(response)
			item['accounts'] = [account.to_dict() for account in response.accounts]

		return data
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get accounts service: {str(e)}'
		)


async def insert_item(
	user_id: str,
	access_token: str,
	item_id: str,
	institution_id: str,
	institution_name: str,
	institution_logo: str,
	institution_color: str,
	cursor: str,
):
	try:
		print_dev_data(access_token)
		encrypted_access_token = encrypt_data(access_token)
		user_supabase_client.table(get_plaid_items_table()).insert(
			{
				'user_id': user_id,
				'access_token': encrypted_access_token,
				'item_id': item_id,
				'institution_id': institution_id,
				'institution_name': institution_name,
				'institution_logo': institution_logo,
				'institution_color': institution_color,
				'cursor': cursor,
			}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in insert plaid item service: {str(e)}'
		)


async def get_access_token_by_institution_id(institution_id: str, user_id: str):
	try:
		response = (
			user_supabase_client.table(get_plaid_items_table())
			.select('access_token')
			.eq('institution_id', institution_id)
			.eq('user_id', user_id)
			.limit(1)
			.single()
			.execute()
		)
		access_token = decrypt_data(response.data['access_token'])
		return access_token
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get access token service: {str(e)}'
		)


async def remove_item(user_id: str, institution_id: str):
	try:
		access_token = await get_access_token_by_institution_id(institution_id, user_id)

		if not access_token:
			return {
				'message': f'Item not found for user {user_id} and institution {institution_id}',
			}

		request = ItemRemoveRequest(access_token=access_token)
		plaid_client.item_remove(request)

		user_supabase_client.table(get_plaid_items_table()).delete().eq(
			'user_id', user_id
		).eq('institution_id', institution_id).execute()

		return
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in remove item service: {str(e)}'
		)


async def transactions_sync(access_token: str, cursor: str = None):
	try:
		params = {'access_token': access_token}
		if cursor:
			params['cursor'] = cursor

		request = TransactionsSyncRequest(**params)
		response = plaid_client.transactions_sync(request)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in transactions sync service: {str(e)}',
		)


async def check_item_exists(item_id: str):
	try:
		response = (
			user_supabase_client.table(get_plaid_items_table())
			.select('id')
			.eq('item_id', item_id)
			.execute()
		)
		return True if response.data else False
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in check item exists service: {str(e)}'
		)
