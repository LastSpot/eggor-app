from datetime import date

from fastapi import HTTPException

from app.balances.services import modify_user_balance
from app.core.supabase import user_supabase_client
from app.stripe.services import (
	create_account,
	generate_login_link,
	get_default_external_account,
	get_stripe_account_id,
	transfer_payout,
)


async def set_up_payout(user_id: str, user_email: str):
	try:
		onboarding_link = await create_account(user_id, user_email)

		return onboarding_link
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in set up payout service: {str(e)}'
		)


async def create_payout_transfer(user_id: str, amount: int):
	try:
		amount_from_cents = amount / 100
		await insert_payout_transaction(user_id, amount_from_cents * -1)
		await modify_user_balance(user_id, amount_from_cents * -1)

		await transfer_payout(user_id, amount)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create payout service: {str(e)}'
		)


async def get_payout_account(user_id: str):
	try:
		stripe_account_id = await get_stripe_account_id(user_id)
		if not stripe_account_id:
			return None
		default_external_account = await get_default_external_account(stripe_account_id)

		return default_external_account
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get payout account service: {str(e)}'
		)


async def insert_payout_transaction(user_id: str, amount: int):
	try:
		(
			user_supabase_client.table('transactions')
			.insert(
				{
					'user_id': user_id,
					'amount': amount,
					'authorized_date': date.today().strftime('%m/%d/%Y'),
				}
			)
			.execute()
		)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in insert payout service: {str(e)}'
		)


async def update_payout_account(user_id: str):
	try:
		stripe_account_id = await get_stripe_account_id(user_id)
		login_link = await generate_login_link(stripe_account_id)

		return login_link
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in update payout account service: {str(e)}'
		)
