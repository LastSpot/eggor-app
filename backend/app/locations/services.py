import logging

from fastapi import HTTPException

from app.core.supabase import user_supabase_client


logger = logging.getLogger(__name__)


async def location_match(
	location_name: str,
	address: str,
	city: str,
	state: str,
	zipcode: str,
	country: str,
	latitude: float,
	longitude: float,
):
	try:
		response = user_supabase_client.rpc(
			'is_partner_location_match',
			{
				'p_name': location_name,
				'p_address': address,
				'p_city': city,
				'p_state': state,
				'p_zipcode': zipcode,
				'p_country': country,
				'p_latitude': latitude,
				'p_longitude': longitude,
			},
			get=True,
		).execute()
		return response.data if response.data else None
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in location match service: {str(e)}'
		)
