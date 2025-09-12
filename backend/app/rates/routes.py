from fastapi import APIRouter, HTTPException, Request

from app.rates.services import get_rates


rates_router = APIRouter()


@rates_router.get('/{location_id}/{month}/{year}')
async def get_rates_route(request: Request, location_id: int, month: int, year: int):
	try:
		rate = await get_rates(location_id, month, year)
		return rate
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get rates route: {str(e)}'
		)
