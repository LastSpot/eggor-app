import pytest
import types
import app.Plaid.plaidServices as ps
from app.Plaid.plaidServices import process_added_transaction, modify_user_balance
from app.core.supabase import supabase_client
import datetime
import pprint

mock_added_transactions = [
	{
		'account_id': '4Doe9Ra8GDIoBl397mm8T4AJBKARXacJWQ3jR',
		'account_owner': None,
		'amount': 100.5,
		'authorized_date': datetime.date(2025, 8, 6),
		'authorized_datetime': None,
		'category': None,
		'category_id': None,
		'check_number': None,
		'counterparties': [
			{
				'confidence_level': 'VERY_HIGH',
				'entity_id': '4D5V2em9D8Z660wkgKzjBJ2mop2EwbV9VwbDB',
				'logo_url': 'https://upload.wikimedia.org/wikipedia/sco/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/763px-Starbucks_Corporation_Logo_2011.svg.png',
				'name': 'Starbucks',
				'phone_number': None,
				'type': 'merchant',
				'website': 'starbucks.com',
			}
		],
		'date': datetime.date(2025, 8, 8),
		'datetime': None,
		'iso_currency_code': 'USD',
		'location': {
			'address': '350 Newbury St',
			'city': 'Boston',
			'country': 'US',
			'lat': 42.34854789822,
			'lon': -71.087262780128,
			'postal_code': '02115',
			'region': 'MA',
			'store_number': None,
		},
		'logo_url': 'https://plaid-merchant-logos.plaid.com/tim_hortons_1022.png',
		'merchant_entity_id': '4D5V2em9D8Z660wkgKzjBJ2mop2EwbV9VwbDB',
		'merchant_name': 'Starbucks',
		'name': 'Starbucks',
		'payment_channel': 'in store',
		'payment_meta': {
			'by_order_of': None,
			'payee': None,
			'payer': None,
			'payment_method': None,
			'payment_processor': None,
			'ppd_id': None,
			'reason': None,
			'reference_number': None,
		},
		'pending': False,
		'pending_transaction_id': None,
		'personal_finance_category': {
			'confidence_level': 'VERY_HIGH',
			'detailed': 'FOOD_AND_DRINK_FAST_FOOD',
			'primary': 'FOOD_AND_DRINK',
		},
		'personal_finance_category_icon_url': 'https://plaid-category-icons.plaid.com/PFC_FOOD_AND_DRINK.png',
		'transaction_code': None,
		'transaction_id': 'Eb5yjQw4vbHGdreVLXXjHPQgaZ5rqjf45wwE3',
		'transaction_type': 'place',
		'unofficial_currency_code': None,
		'website': 'starbucks.com',
	}
]


def to_obj(x):
	if isinstance(x, dict):
		return types.SimpleNamespace(**{k: to_obj(v) for k, v in x.items()})
	if isinstance(x, list):
		return [to_obj(i) for i in x]
	return x


@pytest.mark.asyncio
async def test_process_added_transaction(monkeypatch):
	async def noop_modify_user_balance(user_id, amount):
		return

	monkeypatch.setattr(ps, 'modify_user_balance', noop_modify_user_balance)

	transaction = to_obj(mock_added_transactions[0])
	user_id = '26888623-75bd-4e46-9185-bdba6eb10922'

	# Delete the transaction if it exists
	supabase_client.table('transactions').delete().eq(
		'transaction_id', transaction.transaction_id
	).execute()

	await process_added_transaction(transaction, user_id)

	response = (
		supabase_client.table('transactions')
		.select('*')
		.eq('transaction_id', transaction.transaction_id)
		.limit(1)
		.single()
		.execute()
	)

	# Delete the transaction after the test
	supabase_client.table('transactions').delete().eq(
		'transaction_id', transaction.transaction_id
	).execute()

	assert response.data['transaction_id'] == transaction.transaction_id, (
		'Transaction ID does not match'
	)
	assert response.data['amount'] == transaction.amount, 'Amount does not match'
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


@pytest.mark.asyncio
async def test_modify_user_balance():
	user_id = '26888623-75bd-4e46-9185-bdba6eb10922'
	amount = 100.5

	await modify_user_balance(user_id, amount)

	response = (
		supabase_client.table('balances')
		.select('balance')
		.eq('user_id', user_id)
		.limit(1)
		.single()
		.execute()
	)

	assert response.data['balance'] == amount, 'Addition to balance does not match'

	await modify_user_balance(user_id, amount * -1)

	response = (
		supabase_client.table('balances')
		.select('balance')
		.eq('user_id', user_id)
		.limit(1)
		.single()
		.execute()
	)

	assert response.data['balance'] == 0, 'Subtraction from balance does not match'
