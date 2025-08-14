from app.core.plaid import plaid_client
from plaid.model.products import Products
from plaid.model.country_code import CountryCode
from plaid.model.link_token_create_request import LinkTokenCreateRequest
from plaid.model.link_token_create_request_user import LinkTokenCreateRequestUser
from plaid.model.item_public_token_exchange_request import (
	ItemPublicTokenExchangeRequest,
)
from plaid.model.item_get_request import ItemGetRequest
from plaid.model.institutions_get_by_id_request import InstitutionsGetByIdRequest
from plaid.model.accounts_get_request import AccountsGetRequest
from plaid.model.item_remove_request import ItemRemoveRequest
from plaid.model.transactions_sync_request import TransactionsSyncRequest
from fastapi import HTTPException
from app.core.supabase import supabase_client
from app.core.config import settings
import asyncio
import logging
from datetime import datetime

logger = logging.getLogger(__name__)


async def create_link_token(user_id: str, plaid_access_token: str = None):
	user_model = LinkTokenCreateRequestUser(client_user_id=str(user_id))

	# Base parameters for the Plaid link token creation.
	request = LinkTokenCreateRequest(
		user=user_model,
		client_name='Eggor',
		country_codes=[CountryCode('US')],
		language='en',
	)

	# If an access_token is provided, we are in "update mode".
	# Plaid's API requires that 'products' and 'country_codes' are not sent in update mode.
	if plaid_access_token:
		request.access_token = plaid_access_token
	# If no access_token is provided, we are in "create mode".
	else:
		request.products = [
			Products('auth'),
			Products('transactions'),
		]  # TODO: Add Transfer
		if settings.app_environment == 'dev':
			request['webhook'] = (
				'https://honest-publicly-corgi.ngrok-free.app/plaid/webhooks/log-transaction'  # TODO: update webhook
			)
		else:
			request['webhook'] = 'https://api.eggor.app/plaid/webhooks/log-transaction'

	try:
		response = plaid_client.link_token_create(request)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create link token service: {str(e)}'
		)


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

		# Item details
		item_data = {
			'user_id': user_id,
			'access_token': exchange_response.access_token,
			'item_id': item_response.item.item_id,
			'institution_id': item_response.item.institution_id,
			'institution_name': institution_response.institution.name,
			'institution_logo': institution_response.institution.logo,
			'institution_color': institution_response.institution.primary_color,
			'cursor': transactions_response.next_cursor,
		}

		if settings.app_environment == 'dev':
			plaid_items_table = 'dev_plaid_items'
		else:
			plaid_items_table = 'plaid_items'

		# Store item details in Supabase
		supabase_client.table(plaid_items_table).upsert(
			item_data, on_conflict='user_id,institution_id'
		).execute()

		return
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
		if settings.app_environment == 'dev':
			plaid_items_table = 'dev_plaid_items'
		else:
			plaid_items_table = 'plaid_items'

		items_response = (
			supabase_client.table(plaid_items_table)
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
			request = AccountsGetRequest(access_token=item['access_token'])
			response = plaid_client.accounts_get(request)
			item['accounts'] = [account.to_dict() for account in response.accounts]

		return data
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get accounts service: {str(e)}'
		)


async def remove_item(user_id: str, institution_id: str):
	try:
		if settings.app_environment == 'dev':
			plaid_items_table = 'dev_plaid_items'
		else:
			plaid_items_table = 'plaid_items'

		items_response = (
			supabase_client.table(plaid_items_table)
			.select('access_token')
			.eq('user_id', user_id)
			.eq('institution_id', institution_id)
			.limit(1)
			.single()
			.execute()
		)

		if not items_response.data:
			raise HTTPException(
				status_code=400,
				detail=f'Item not found for user {user_id} and institution {institution_id}',
			)

		access_token = items_response.data['access_token']

		request = ItemRemoveRequest(access_token=access_token)
		plaid_client.item_remove(request)

		supabase_client.table(plaid_items_table).delete().eq('user_id', user_id).eq(
			'institution_id', institution_id
		).execute()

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


async def log_transaction(item_id: str):
	BATCH_SIZE = 25

	try:
		if settings.app_environment == 'dev':
			plaid_items_table = 'dev_plaid_items'
		else:
			plaid_items_table = 'plaid_items'

		response = (
			supabase_client.table(plaid_items_table)
			.select('*')
			.eq('item_id', item_id)
			.maybe_single()
			.execute()
		)
		if not response.data:
			raise HTTPException(
				status_code=400,
				detail=f'Item not found for item_id {item_id}',
			)

		user_id = response.data['user_id']
		cursor = response.data['cursor']

		added = []
		modified = []
		removed = []  # Removed transaction ids
		has_more = True

		while has_more:
			transactions_response = await transactions_sync(
				response.data['access_token'], cursor
			)
			cursor = transactions_response.next_cursor
			has_more = transactions_response.has_more

			added.extend(transactions_response.added)
			modified.extend(transactions_response.modified)
			removed.extend(transactions_response.removed)

		supabase_client.table(plaid_items_table).update({'cursor': cursor}).eq(
			'item_id', item_id
		).execute()

		# Process added transactions in batches
		for i in range(0, len(added), BATCH_SIZE):
			batch = added[i : i + BATCH_SIZE]
			await asyncio.gather(
				*(process_added_transaction(txn, user_id) for txn in batch)
			)

		# TODO: Process modified transactions

		# TODO: Process removed transactions

		return {'added': added, 'modified': modified, 'removed': removed}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in log transaction service: {str(e)}'
		)


async def process_added_transaction(transaction, user_id):
	try:
		if transaction.pending:
			return

		transaction_id = transaction.transaction_id
		amount = transaction.amount
		# When the transaction is authorized
		authorized_date = transaction.authorized_date.isoformat()
		# When the transaction is posted/confirmed
		posted_date = transaction.date.isoformat()
		location_name = transaction.merchant_name
		address = transaction.location.address
		city = transaction.location.city
		state = transaction.location.region
		zipcode = transaction.location.postal_code
		country = transaction.location.country
		latitude = transaction.location.lat
		longitude = transaction.location.lon

		location_response = supabase_client.rpc(
			'is_partner_location_match',
			{
				'p_name': location_name,
				'p_address': address,
				'p_city': city,
				'p_state': state,
				'p_zipcode': zipcode,
				'p_country': country,
				'p_latitude': latitude,
				'p_longitude': longitude,
			},
			get=True,
		).execute()

		location_id = location_response.data if location_response.data else None

		if location_id:
			rate_response = (
				supabase_client.table('rates')
				.select('*')
				.eq('location_id', location_id)
				.limit(1)
				.single()
				.execute()
			)
			cashback_rate = rate_response.data['cashback_rate']

			current_date = datetime.now().weekday()
			weekday_dict = {
				0: 'Monday',
				1: 'Tuesday',
				2: 'Wednesday',
				3: 'Thursday',
				4: 'Friday',
				5: 'Saturday',
				6: 'Sunday',
			}
			weekday = weekday_dict[current_date]

			rate = next(
				(
					entry.get('rate')
					for entry in cashback_rate
					if isinstance(entry, dict) and entry.get('weekday') == weekday
				),
				None,
			)

			if rate:
				rate = int(rate)
				cashback_amount = round(amount * (rate / 100), 2)
			else:
				rate = 0
				cashback_amount = 0

			supabase_client.table('transactions').insert(
				{
					'user_id': user_id,
					'transaction_id': transaction_id,
					'amount': amount,
					'cashback_amount': cashback_amount,
					'cashback_rate': rate,
					'authorized_date': authorized_date,
					'posted_date': posted_date,
					'location_id': location_id,
					'location_name': location_name,
					'street_address': address,
					'city': city,
					'state': state,
					'zipcode': zipcode,
					'country': country,
					'latitude': latitude,
					'longitude': longitude,
				}
			).execute()
			await modify_user_balance(user_id, amount)
		else:
			logger.info(
				f'No matching partner location for transaction {transaction_id}'
			)
	except Exception as e:
		logger.error(
			f'Failed to process transaction {getattr(transaction, "transaction_id", "unknown")}: {e}'
		)


async def modify_user_balance(user_id: str, amount: float):
	try:
		current_balance_response = (
			supabase_client.table('balances')
			.select('balance')
			.eq('user_id', user_id)
			.limit(1)
			.single()
			.execute()
		)
		balance = current_balance_response.data['balance']
		supabase_client.table('balances').upsert(
			{'balance': balance + amount, 'user_id': user_id}, on_conflict='user_id'
		).execute()
		return
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in modify user balance service: {str(e)}'
		)
