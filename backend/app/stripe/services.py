from fastapi import HTTPException
import stripe

from app.core.config import settings
from app.core.supabase import supabase_client


stripe.api_key = settings.stripe_secret_key


async def create_account(user_id: str, email: str):
	try:
		account = stripe.Account.create(
			country='US',
			type='express',
			email=email,
			business_type='individual',
			capabilities={'transfers': {'requested': True}},
		)
		await insert_stripe_account(user_id, account.id)
		onboarding_link = await generate_onboarding_link(user_id)

		return onboarding_link
	except Exception as e:
		raise HTTPException(status_code=400, detail=f'Error creating account: {str(e)}')


async def delete_account(user_id: str):
	try:
		account = await get_stripe_account(user_id)
		stripe.Account.delete(account['account_id'])
	except Exception as e:
		raise HTTPException(status_code=400, detail=f'Error deleting account: {str(e)}')


async def insert_stripe_account(user_id: str, account_id: str):
	try:
		supabase_client.table('stripe_accounts').insert(
			{'user_id': user_id, 'account_id': account_id}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error inserting stripe account: {str(e)}'
		)


async def get_stripe_account(user_id: str):
	try:
		account = (
			supabase_client.table('stripe_accounts')
			.select('account_id')
			.eq('user_id', user_id)
			.limit(1)
			.maybe_single()
			.execute()
		)
		return account.data
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error getting stripe account: {str(e)}'
		)


async def generate_onboarding_link(user_id: str):
	try:
		account = (
			supabase_client.table('stripe_accounts')
			.select('account_id')
			.eq('user_id', user_id)
			.limit(1)
			.single()
			.execute()
		)
		account_id = account.data[0]['account_id']
		link = stripe.AccountLink.create(
			account=account_id,
			refresh_url='eggor://wallet',
			return_url='eggor://wallet',
			type='account_onboarding',
		)
		return link
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error generating onboarding link: {str(e)}'
		)


async def create_external_account(
	stripe_account_id: str, account_id_from_plaid_processor: str
):
	try:
		external_account = stripe.Account.create_external_account(
			account=stripe_account_id,
			external_account=account_id_from_plaid_processor,
		)
		return external_account
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error creating external account: {str(e)}'
		)


async def transfer_payout(user_id: str, amount: int):
	try:
		account = await get_stripe_account(user_id)
		if not account:
			raise HTTPException(status_code=400, detail='Stripe account not found')

		transfer = stripe.Transfer.create(
			amount=amount,
			currency='usd',
			destination=account['account_id'],
		)
		return {
			'transfer_id': transfer.id,
			'amount': transfer.amount,
			'currency': transfer.currency,
			'destination': transfer.destination,
		}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error transferring payout: {str(e)}'
		)
