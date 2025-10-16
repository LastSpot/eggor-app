from datetime import datetime

from fastapi import HTTPException

from app.core.supabase import merchant_supabase_client
from app.stripe.services import create_customer, create_invoice


async def create_merchant(name: str, email: str, location_id: int):
	try:
		merchant = await create_merchant_user(email)
		stripe_customer = await create_customer(email, name)

		await insert_merchant_location(merchant.user.id, location_id)
		await insert_stripe_customer(merchant.user.id, stripe_customer.id)
		await insert_base_rates(location_id)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create merchant service: {str(e)}'
		)


async def create_merchant_user(email: str):
	try:
		response = merchant_supabase_client.auth.sign_up(
			{
				'email': email,
				'password': 'Password#123',
			}
		)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create merchant user service: {str(e)}'
		)


async def insert_merchant_location(user_id: str, location_id: int):
	try:
		merchant_supabase_client.table('location_owners').insert(
			{'user_id': user_id, 'location_id': location_id}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in insert merchant location service: {str(e)}',
		)


async def insert_base_rates(location_id: int):
	base_rates = [
		{'total': 20, 'weekday': 'Monday', 'cashback': 19},
		{'total': 20, 'weekday': 'Tuesday', 'cashback': 19},
		{'total': 20, 'weekday': 'Wednesday', 'cashback': 19},
		{'total': 20, 'weekday': 'Thursday', 'cashback': 19},
		{'total': 5, 'weekday': 'Friday', 'cashback': 4},
		{'total': 5, 'weekday': 'Saturday', 'cashback': 4},
		{'total': 5, 'weekday': 'Sunday', 'cashback': 4},
	]

	month = datetime.now().month
	year = datetime.now().year

	try:
		merchant_supabase_client.table('rates').insert(
			{
				'month': month,
				'year': year,
				'location_id': location_id,
				'rate': base_rates,
			}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in insert base rates service: {str(e)}'
		)


async def insert_stripe_customer(user_id: str, customer_id: str):
	try:
		merchant_supabase_client.table('stripe_customers').insert(
			{'user_id': user_id, 'customer_id': customer_id}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in insert stripe customer service: {str(e)}',
		)


async def get_customer_ids():
	try:
		response = (
			merchant_supabase_client.table('stripe_customers')
			.select('customer_id')
			.eq('status', 'active')
			.execute()
		)
		return response.data
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in getting stripe customer ids: {str(e)}',
		)


async def send_invoices():
	try:
		customers = await get_customer_ids()
		for customer in customers:
			await create_invoice(customer.customer_id)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in send invoices service: {str(e)}'
		)
