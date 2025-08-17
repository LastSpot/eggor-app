import asyncio
from datetime import datetime
import logging

from fastapi import HTTPException

from app.balances.services import modify_user_balance
from app.core.config import settings
from app.core.supabase import supabase_client
from app.plaid.services import transactions_sync


logger = logging.getLogger(__name__)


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
