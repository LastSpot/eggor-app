from fastapi import HTTPException

from app.balances.services import insert_balance
from app.core.config import settings
from app.core.supabase import user_supabase_client
from app.plaid.services import remove_item
from app.stripe.services import delete_stripe_account


async def set_up_user(user_id: str):
	try:
		await insert_balance(user_id, 0)

	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in set up user service: {str(e)}'
		)


async def log_in(email: str, password: str):
	try:
		response = user_supabase_client.auth.sign_in_with_password(
			{
				'email': email,
				'password': password,
			}
		)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in log in service: {str(e)}'
		)


async def delete_user(user_id: str):
	try:
		if settings.app_environment == 'dev':
			plaid_items_table = 'dev_plaid_items'
		else:
			plaid_items_table = 'plaid_items'

		item_response = (
			user_supabase_client.table(plaid_items_table)
			.select('institution_id')
			.eq('user_id', user_id)
			.execute()
		)
		for item in item_response.data:
			await remove_item(user_id, item['institution_id'])

		await delete_stripe_account(user_id)

		user_supabase_client.auth.admin.delete_user(user_id)

	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in delete user service: {str(e)}'
		)
