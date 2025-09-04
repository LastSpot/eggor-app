from fastapi import HTTPException
import stripe

from app.core.config import settings
from app.core.supabase import supabase_client


stripe.api_key = settings.stripe_secret_key


async def create_account(user_id: str, email: str, stripe_token: str):
	try:
		account = stripe.Account.create(
			country='US',
			type='express',
			email=email,
			controllers={'stripe_dashboard': {'type': 'express'}},
			business_type='individual',
			business_profile={
				'product_description': 'Cashback app payouts (consumer users)',
				'url': 'https://eggor.app',
			},
			capabilities={'transfers': {'requested': True}},
			external_accounts=stripe_token,
		)
		await insert_stripe_account(user_id, account.id)

		onboarding_link = await generate_onboarding_link(account.id)

		return onboarding_link
	except Exception as e:
		raise HTTPException(status_code=400, detail=f'Error creating account: {str(e)}')


async def update_account(user_id: str):
	try:
		stripe_account_id = await get_stripe_account_id(user_id)
		login_link = await generate_login_link(stripe_account_id)
		return login_link
	except Exception as e:
		raise HTTPException(status_code=400, detail=f'Error updating account: {str(e)}')


async def delete_stripe_account(user_id: str):
	try:
		account = await get_stripe_account_id(user_id)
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


async def get_stripe_account_id(user_id: str):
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


async def generate_onboarding_link(account_id: str):
	try:
		onboard_link = stripe.AccountLink.create(
			account=account_id,
			refresh_url='https://web.eggor.app',
			return_url='https://web.eggor.app',
			type='account_onboarding',
			collection_options={
				'fields': 'eventually_due',
				'future_requirements': 'include',
			},
		)
		return onboard_link
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error generating onboarding link: {str(e)}'
		)


async def generate_login_link(account_id: str):
	try:
		login_link = stripe.Account.create_login_link(account_id)
		return login_link
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error generating login link: {str(e)}'
		)


async def transfer_payout(user_id: str, amount: int):
	try:
		account = await get_stripe_account_id(user_id)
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
