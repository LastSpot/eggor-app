from fastapi import HTTPException

from app.core.stripe import stripe
from app.core.supabase import user_supabase_client


async def delete_stripe_account(account_id: str):
	try:
		stripe.Account.delete(account_id)
		user_supabase_client.table('stripe_accounts').delete().eq(
			'account_id', account_id
		).execute()
		return {'message': 'Stripe account deleted'}
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in internal deleting stripe account: {str(e)}',
		)
