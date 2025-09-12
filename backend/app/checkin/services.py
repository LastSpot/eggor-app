from datetime import date
import logging

from fastapi import HTTPException

from app.core.supabase import user_supabase_client


logger = logging.getLogger(__name__)


async def get_checkin(user_id: str, location_id: int, authorized_date_str: str):
	# authorized_date_str is like 'YYYY-MM-DD'
	today = date.today()
	formatted_date = today.strftime('%Y-%m-%d')

	try:
		response = (
			user_supabase_client.table('check-in')
			.select('id')
			.eq('user_id', user_id)
			.eq('location_id', location_id)
			.eq('checkin_date', formatted_date)
			.execute()
		)
		return True if response.data else False
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in get checkin service: {str(e)}',
		)
