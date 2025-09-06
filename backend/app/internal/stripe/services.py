from fastapi import HTTPException
import stripe

from app.core.config import settings
from app.core.supabase import supabase_client


stripe.api_key = settings.stripe_secret_key


async def delete_stripe_account(account_id: str):
	try:
		stripe.Account.delete(account_id)
		supabase_client.table('stripe_accounts').delete().eq(
			'account_id', account_id
		).execute()
		return {'message': 'Stripe account deleted'}
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in internal deleting stripe account: {str(e)}',
		)
