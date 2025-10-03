import asyncio
from datetime import date, timedelta
import logging

from fastapi import HTTPException
from starlette.responses import JSONResponse

from app.balances.services import modify_user_balance
from app.checkin.services import get_checkin
from app.core.config import settings
from app.core.security import decrypt_data
from app.core.supabase import user_supabase_client
from app.locations.services import location_match
from app.plaid.services import get_plaid_items_table, transactions_sync
from app.rates.services import get_rates, get_today_rate
from app.stripe.services import create_invoice_item
from app.transactions.schemas import TransactionInsert


logger = logging.getLogger(__name__)


async def insert_transaction(
	user_id: str,
	transaction_id: str,
	amount: float,
	cashback_amount: float,
	cashback_rate: int,
	authorized_date: str,
	posted_date: str,
	location_id: int,
	location_name: str,
	street_address: str,
	city: str,
	state: str,
	zipcode: str,
	country: str,
	latitude: float,
	longitude: float,
):
	try:
		user_supabase_client.table('transactions').insert(
			{
				'user_id': user_id,
				'transaction_id': transaction_id,
				'amount': amount,
				'cashback_amount': cashback_amount,
				'cashback_rate': cashback_rate,
				'authorized_date': authorized_date,
				'posted_date': posted_date,
				'location_id': location_id,
				'location_name': location_name,
				'street_address': street_address,
				'city': city,
				'state': state,
				'zipcode': zipcode,
				'country': country,
				'latitude': latitude,
				'longitude': longitude,
			}
		).execute()
		return
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in insert transaction service: {str(e)}'
		)


async def insert_fake_transaction(
	user_id: str,
	amount: float,
	authorized_date: str,
	location_name: str,
):
	try:
		if settings.app_environment == 'dev':
			transaction_id = 'fake-transaction-id'
		else:
			transaction_id = None

		user_supabase_client.table('transactions').insert(
			{
				'user_id': user_id,
				'transaction_id': transaction_id,
				'amount': amount,
				'authorized_date': authorized_date,
				'location_name': location_name,
				'street_address': 'Fake Street',
				'city': 'Fake City',
				'state': 'Fake State',
				'zipcode': 'Fake Zipcode',
				'country': 'Fake Country',
				'latitude': 12.34,
				'longitude': 56.78,
			}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in insert fake transaction service: {str(e)}',
		)


async def log_transaction(item_id: str):
	BATCH_SIZE = 25
	plaid_items_table = get_plaid_items_table()

	try:
		response = (
			user_supabase_client.table(plaid_items_table)
			.select('user_id, access_token, cursor')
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
		access_token = decrypt_data(response.data['access_token'])

		added = []
		modified = []
		removed = []  # Removed transaction ids
		has_more = True

		while has_more:
			transactions_response = await transactions_sync(access_token, cursor)
			cursor = transactions_response.next_cursor
			has_more = transactions_response.has_more

			added.extend(transactions_response.added)
			modified.extend(transactions_response.modified)
			removed.extend(transactions_response.removed)

		user_supabase_client.table(plaid_items_table).update({'cursor': cursor}).eq(
			'item_id', item_id
		).execute()

		# Process added transactions in batches
		for i in range(0, len(added), BATCH_SIZE):
			batch = added[i : i + BATCH_SIZE]
			await asyncio.gather(
				*(process_added_transaction(txn, user_id) for txn in batch)
			)

		return {'added': added, 'modified': modified, 'removed': removed}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in log transaction service: {str(e)}'
		)


async def process_added_transaction(transaction: TransactionInsert, user_id: str):
	try:
		if transaction.pending and transaction.amount > 0:
			return

		if not transaction.authorized_date or not transaction.date:
			return JSONResponse(
				{
					'message': 'Authorized date and posted date are required',
				},
				status_code=404,
			)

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

		# Insert all posted transactions
		# await insert_fake_transaction(
		# 	user_id,
		# 	amount,
		# 	authorized_date,
		# 	location_name,
		# )

		if not (
			location_name
			and address
			and city
			and state
			and zipcode
			and country
			and latitude
			and longitude
		):
			return JSONResponse(
				{
					'message': 'Location name, address, city, state, zipcode, country, latitude, and longitude are required',
				},
				status_code=404,
			)

		location_response = await location_match(
			location_name,
			address,
			city,
			state,
			zipcode,
			country,
			latitude,
			longitude,
		)

		location_id = location_response if location_response else None

		if location_id:
			checkin_response = await get_checkin(user_id, location_id, authorized_date)
			if not checkin_response:
				return JSONResponse(
					{
						'message': f'User {user_id} has not checked in to location with id: {location_id}, on {authorized_date}.'
					},
					status_code=402,
				)

			month = transaction.authorized_date.month
			year = transaction.authorized_date.year
			rate_response = await get_rates(location_id, month, year)
			rates = rate_response['rate']

			rate = get_today_rate(rates)

			cashback_rate = rate['cashback']

			if rate:
				cashback_amount = round(amount * (rate['cashback'] / 100), 2)
			else:
				cashback_amount = 0

			await insert_transaction(
				user_id,
				transaction_id,
				amount,
				cashback_amount,
				cashback_rate,
				authorized_date,
				posted_date,
				location_id,
				location_name,
				address,
				city,
				state,
				zipcode,
				country,
				latitude,
				longitude,
			)
			await modify_user_balance(user_id, amount)
			await create_invoice_item(
				location_id, amount, cashback_amount, cashback_rate, authorized_date
			)
		else:
			return {
				'message': f'No matching partner location for transaction with id: {transaction_id}.'
			}
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in process added transaction service: {str(e)}',
		)


async def get_past_transactions(location_id: int, days: int):
	today = date.today()
	days_ago = today - timedelta(days=days)

	transactions = (
		user_supabase_client.table('transactions')
		.select(
			'transaction_id, authorized_date, amount, cashback_amount, cashback_rate'
		)
		.eq('location_id', location_id)
		.gte('authorized_date', days_ago.isoformat())
		.lt('authorized_date', today.isoformat())
		.execute()
	)
	return transactions.data
