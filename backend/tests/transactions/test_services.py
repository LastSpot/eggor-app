import types

import pytest

from app.core.supabase import user_supabase_client
import app.transactions.services as ts
from app.transactions.services import process_added_transaction
from tests.test_data.transactions import mock_transactions


def to_obj(x):
	if isinstance(x, dict):
		return types.SimpleNamespace(**{k: to_obj(v) for k, v in x.items()})
	if isinstance(x, list):
		return [to_obj(i) for i in x]
	return x


@pytest.mark.asyncio
async def test_process_added_transaction(monkeypatch, test_user_id):
	# Force balance modification to no-op
	async def fake_modify_user_balance(user_id, amount):
		return

	# Force a partner location match
	async def fake_location_match(
		location_name, address, city, state, zipcode, country, latitude, longitude
	):
		return 1

	# Force check-in to always be truthy
	async def fake_get_checkin(user_id, location_id, authorized_date):
		return True

	# Force rate fetch and today rate resolution to 10%
	async def fake_get_rate(location_id):
		return {'rate': []}

	def fake_get_today_rate(rates):
		return {'cashback': 10, 'total': 10}

	async def fake_insert_fake_transaction(
		user_id,
		amount,
		authorized_date,
		location_name,
		street_address,
		city,
		state,
		zipcode,
		country,
		latitude,
		longitude,
	):
		return

	monkeypatch.setattr(ts, 'modify_user_balance', fake_modify_user_balance)
	monkeypatch.setattr(ts, 'location_match', fake_location_match)
	monkeypatch.setattr(ts, 'get_checkin', fake_get_checkin)
	monkeypatch.setattr(ts, 'get_rate', fake_get_rate)
	monkeypatch.setattr(ts, 'get_today_rate', fake_get_today_rate)
	monkeypatch.setattr(ts, 'insert_fake_transaction', fake_insert_fake_transaction)

	transaction = to_obj(mock_transactions[0])
	user_id = test_user_id

	# Delete the transaction if it exists
	user_supabase_client.table('transactions').delete().eq(
		'transaction_id', transaction.transaction_id
	).execute()

	await process_added_transaction(transaction, user_id)

	response = (
		user_supabase_client.table('transactions')
		.select('*')
		.eq('transaction_id', transaction.transaction_id)
		.limit(1)
		.maybe_single()
		.execute()
	)

	# Delete the transaction after the test
	user_supabase_client.table('transactions').delete().eq(
		'transaction_id', transaction.transaction_id
	).execute()

	assert response, 'Transaction not found'

	assert response.data['transaction_id'] == transaction.transaction_id, (
		'Transaction ID does not match'
	)
	assert response.data['amount'] == transaction.amount, 'Amount does not match'
	assert response.data['cashback_rate'] == 10, 'Cashback rate should be 10%'
	assert response.data['cashback_amount'] == round(transaction.amount * 0.10, 2), (
		'Cashback amount should be 10% of amount'
	)
	assert (
		response.data['authorized_date'] == transaction.authorized_date.isoformat()
	), 'Authorized date does not match'
	assert response.data['posted_date'] == transaction.date.isoformat(), (
		'Posted date does not match'
	)
	assert response.data['location_name'] == transaction.merchant_name, (
		'Location name does not match'
	)
	assert response.data['street_address'] == transaction.location.address, (
		'Street address does not match'
	)
	assert response.data['city'] == transaction.location.city, 'City does not match'
	assert response.data['state'] == transaction.location.region, 'State does not match'
	assert response.data['zipcode'] == transaction.location.postal_code, (
		'Zipcode does not match'
	)
	assert response.data['country'] == transaction.location.country, (
		'Country does not match'
	)
