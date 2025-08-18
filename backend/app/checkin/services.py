from datetime import date, datetime, timedelta, timezone
import logging

from fastapi import HTTPException

from app.core.supabase import supabase_client


logger = logging.getLogger(__name__)


async def get_checkin(user_id: str, location_id: int, authorized_date_str: str):
	# authorized_date_str is like 'YYYY-MM-DD'
	day = date.fromisoformat(authorized_date_str)
	start = datetime.combine(day, datetime.min.time(), tzinfo=timezone.utc)
	end = start + timedelta(days=1)

	try:
		response = (
			supabase_client.table('check-in')
			.select('id')
			.eq('user_id', user_id)
			.eq('location_id', location_id)
			.gte('checked_in_at', start.isoformat())
			.lt('checked_in_at', end.isoformat())
			.execute()
		)
		return response.data
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in get checkin service: {str(e)}',
		)
