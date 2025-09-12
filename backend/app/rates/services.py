from datetime import datetime
import logging

from fastapi import HTTPException

from app.core.supabase import merchant_supabase_client
from app.rates.schemas import Rates


logger = logging.getLogger(__name__)


async def get_past_rates(location_id: int, month: int, year: int, depth: int = 0):
	if depth >= 3:
		return None
	else:
		try:
			past_month = month - 1
			year_of_past_month = year

			if past_month == 0:
				past_month = 12
				year_of_past_month -= 1

			response = (
				merchant_supabase_client.table('rates')
				.select('rate')
				.eq('location_id', location_id)
				.eq('month', past_month)
				.eq('year', year_of_past_month)
				.limit(1)
				.execute()
			)

			if response.data:
				await insert_rates(location_id, month, year, response.data[0]['rate'])
				return response.data[0]
			else:
				return await get_past_rates(
					location_id, past_month, year_of_past_month, depth + 1
				)

		except Exception as e:
			raise HTTPException(
				status_code=400, detail=f'Error in get past rate service: {str(e)}'
			)


async def get_rates(location_id: int, month: int, year: int):
	try:
		response = (
			merchant_supabase_client.table('rates')
			.select('rate')
			.eq('location_id', location_id)
			.eq('month', month)
			.eq('year', year)
			.limit(1)
			.execute()
		)
		if response.data:
			return response.data[0]
		else:
			past_rate = await get_past_rates(location_id, month, year, 0)
			return past_rate
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get rate service: {str(e)}'
		)


async def insert_rates(location_id: int, month: int, year: int, rates: list[Rates]):
	try:
		merchant_supabase_client.table('rates').insert(
			{
				'location_id': location_id,
				'month': month,
				'year': year,
				'rate': rates,
			}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in insert rates service: {str(e)}'
		)


def get_today_rate(rates: list[Rates]):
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

	match = next(
		(rate for rate in rates if rate.get('weekday') == weekday),
		None,
	)
	return {
		'cashback': match.get('cashback'),
		'total': match.get('total'),
	}
