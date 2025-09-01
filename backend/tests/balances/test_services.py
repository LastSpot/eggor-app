import pytest

from app.balances.services import modify_user_balance
from app.core.supabase import supabase_client


@pytest.mark.asyncio
async def test_modify_user_balance(test_user_id):
	user_id = test_user_id
	amount = 100.5

	current_balance_response = (
		supabase_client.table('balances')
		.select('balance')
		.eq('user_id', user_id)
		.limit(1)
		.maybe_single()
		.execute()
	)

	current_balance = current_balance_response.data['balance']

	await modify_user_balance(user_id, amount)

	response = (
		supabase_client.table('balances')
		.select('balance')
		.eq('user_id', user_id)
		.limit(1)
		.maybe_single()
		.execute()
	)

	assert response.data['balance'] == current_balance + amount, (
		'Addition to balance does not match'
	)

	await modify_user_balance(user_id, amount * -1)

	response = (
		supabase_client.table('balances')
		.select('balance')
		.eq('user_id', user_id)
		.limit(1)
		.maybe_single()
		.execute()
	)

	assert response.data['balance'] == current_balance, (
		'Subtraction from balance does not match'
	)
