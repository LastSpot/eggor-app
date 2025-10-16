from fastapi import HTTPException

from app.core.config import settings
from app.core.stripe import stripe
from app.core.supabase import user_supabase_client
from app.invoice.services import insert_invoice_item


def get_stripe_accounts_table():
	if settings.app_environment == 'dev':
		return 'dev_stripe_accounts'
	else:
		return 'stripe_accounts'


async def create_account(user_id: str, email: str):
	try:
		existing_account_id = await get_stripe_account_id(user_id)
		if existing_account_id:
			return await generate_onboarding_link(existing_account_id)

		if settings.app_environment == 'dev':
			email = 'example@example.com'

		account = stripe.Account.create(
			country='US',
			type='express',
			email=email,
			business_type='individual',
			business_profile={
				'product_description': 'Cashback app payouts (consumer users)',
				'url': 'https://eggor.app',
			},
			capabilities={'transfers': {'requested': True}},
		)
		await insert_stripe_account(user_id, account.id)

		onboarding_link = await generate_onboarding_link(account.id)

		return onboarding_link
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error creating stripe connect account: {str(e)}'
		)


async def create_customer(email: str, name: str):
	try:
		customer = stripe.Customer.create(
			name=name,
			email=email,
		)
		return customer
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error creating stripe customer: {str(e)}',
		)


async def create_invoice_item(
	location_id: int,
	amount: int,
	cashback_amount: int,
	cashback_rate: int,
	authorized_date: str,
):
	try:
		invoice_item = stripe.InvoiceItem.create(
			customer=location_id,
			amount=cashback_amount,
			currency='usd',
			description=f'Date: {authorized_date} \n Amount: {amount} \n Cashback Amount: {cashback_amount} \n Cashback Rate: {cashback_rate}',
		)
		await insert_invoice_item(invoice_item.id, location_id)
		return invoice_item
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error creating invoice item: {str(e)}'
		)


async def create_invoice(customer_id: str):
	try:
		invoice = stripe.Invoice.create(
			customer=customer_id,
			collection_method='send_invoice',
			days_until_due=15,
			description=f'Cashback Invoice for Customer {customer_id}',
			automatic_tax={'enabled': True},
			auto_advance=True,
		)
		if invoice.total > 0:
			await finalize_invoice(invoice.id)
		return invoice
	except Exception as e:
		raise HTTPException(status_code=400, detail=f'Error creating invoice: {str(e)}')


async def finalize_invoice(invoice_id: str):
	try:
		stripe.Invoice.finalize_invoice(invoice_id)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error finalizing invoice: {str(e)}'
		)


async def generate_onboarding_link(account_id: str):
	try:
		onboard_link = stripe.AccountLink.create(
			account=account_id,
			refresh_url='https://web.eggor.app/stripe-redirect',
			return_url='https://web.eggor.app/stripe-redirect',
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


async def update_account(user_id: str):
	try:
		stripe_account_id = await get_stripe_account_id(user_id)
		login_link = await generate_login_link(stripe_account_id)
		return login_link
	except Exception as e:
		raise HTTPException(status_code=400, detail=f'Error updating account: {str(e)}')


async def insert_stripe_account(user_id: str, account_id: str):
	try:
		user_supabase_client.table(get_stripe_accounts_table()).insert(
			{'user_id': user_id, 'account_id': account_id}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error inserting stripe account: {str(e)}'
		)


async def get_stripe_account_id(user_id: str):
	try:
		response = (
			user_supabase_client.table(get_stripe_accounts_table())
			.select('account_id')
			.eq('user_id', user_id)
			.limit(1)
			.maybe_single()
			.execute()
		)
		return response.data['account_id'] if response else None
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error getting stripe account: {str(e)}'
		)


async def get_default_external_account(account_id: str):
	try:
		external_accounts = stripe.Account.list_external_accounts(account_id)

		default = next(
			(
				account
				for account in external_accounts.data
				if account.default_for_currency and account.currency == 'usd'
			),
			None,
		)

		if not default:
			return None
		else:
			external_account_id = default.id
			last4 = default.last4
			bank_name = default.bank_name

		return {
			'external_account_id': external_account_id,
			'last4': last4,
			'bank_name': bank_name,
		}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error getting default external account: {str(e)}'
		)


async def transfer_payout(user_id: str, amount: int):
	try:
		account_id = await get_stripe_account_id(user_id)

		transfer = stripe.Transfer.create(
			amount=amount,
			currency='usd',
			destination=account_id,
		)
		return {
			'transfer_id': transfer.id,
			'amount': transfer.amount,
			'currency': transfer.currency,
			'destination': transfer.destination,
		}
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in stripe transferring payout service: {str(e)}',
		)


async def delete_stripe_account(user_id: str):
	try:
		account = await get_stripe_account_id(user_id)
		if not account:
			return
		stripe.Account.delete(account)

		user_supabase_client.table(get_stripe_accounts_table()).delete().eq(
			'user_id', user_id
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error stripe deleting account: {str(e)}'
		)
