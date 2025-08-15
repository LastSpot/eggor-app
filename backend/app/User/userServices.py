from app.core.supabase import supabase_client
from fastapi import HTTPException
from app.Plaid.plaidServices import remove_item
from app.core.config import settings


async def log_in(email: str, password: str):
	try:
		response = supabase_client.auth.sign_in_with_password(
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
			supabase_client.table(plaid_items_table)
			.select('institution_id')
			.eq('user_id', user_id)
			.execute()
		)
		for item in item_response.data:
			await remove_item(user_id, item['institution_id'])

		delete_response = supabase_client.auth.admin.delete_user(user_id)
		return delete_response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in delete user service: {str(e)}'
		)
