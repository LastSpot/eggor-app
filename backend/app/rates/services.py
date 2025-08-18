from datetime import datetime
import logging

from fastapi import HTTPException

from app.core.supabase import supabase_client
from app.rates.schemas import CashbackRate


logger = logging.getLogger(__name__)


async def get_rate(location_id: str):
	try:
		response = (
			supabase_client.table('rates')
			.select('*')
			.eq('location_id', location_id)
			.limit(1)
			.single()
			.execute()
		)
		return response.data if response.data else None
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get rate service: {str(e)}'
		)


def get_today_rate(cashback_rate: list[CashbackRate]):
	current_date = datetime.now().weekday()
	weekday_dict = {
		0: 'Monday',
		1: 'Tuesday',
		2: 'Wednesday',
		3: 'Thursday',
		4: 'Friday',
		5: 'Saturday',
		6: 'Sunday',
	}
	weekday = weekday_dict[current_date]

	rate = next(
		(
			entry.get('rate')
			for entry in cashback_rate
			if isinstance(entry, dict) and entry.get('weekday') == weekday
		),
		None,
	)
	return int(rate) if rate else 0
