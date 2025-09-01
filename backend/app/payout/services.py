from datetime import date

from fastapi import HTTPException

from app.balances.services import modify_user_balance
from app.core.supabase import supabase_client
from app.stripe.services import create_account, transfer_payout


async def set_up_payout(user_id: str, user_email: str):
	try:
		onboarding_link = await create_account(user_id, user_email)
		return onboarding_link
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in set up payout service: {str(e)}'
		)


async def create_payout(user_id: str, amount: int):
	try:
		await transfer_payout(user_id, amount)
		await modify_user_balance(user_id, amount)
		await insert_payout(user_id, amount)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create payout service: {str(e)}'
		)


async def insert_payout(user_id: str, amount: int):
	try:
		await (
			supabase_client.table('transactions')
			.insert(
				{
					'user_id': user_id,
					'amount': amount * -1,
					'authorized_date': date.today().strftime('%m/%d/%Y'),
				}
			)
			.execute()
		)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in insert payout service: {str(e)}'
		)
