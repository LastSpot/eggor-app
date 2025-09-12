import logging

from fastapi import HTTPException

from app.core.supabase import user_supabase_client


logger = logging.getLogger(__name__)


async def insert_balance(user_id: str, balance: float):
	try:
		user_supabase_client.table('balances').insert(
			{'user_id': user_id, 'balance': balance}
		).execute()
		return
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in insert balance service: {str(e)}'
		)


async def modify_user_balance(user_id: str, amount: float):
	try:
		current_balance_response = (
			user_supabase_client.table('balances')
			.select('balance')
			.eq('user_id', user_id)
			.limit(1)
			.single()
			.execute()
		)
		balance = current_balance_response.data['balance']
		if balance + amount < 0:
			raise HTTPException(status_code=400, detail='Balance cannot be negative')

		user_supabase_client.table('balances').upsert(
			{'balance': balance + amount, 'user_id': user_id}, on_conflict='user_id'
		).execute()
		return
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in modify user balance service: {str(e)}'
		)
