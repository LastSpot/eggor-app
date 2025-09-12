from fastapi import APIRouter, HTTPException, Request

from app.rates.services import get_rate


rates_router = APIRouter()


@rates_router.get('/{location_id}')
async def get_rates_route(request: Request, location_id: int):
	try:
		rate = await get_rate(location_id)
		return rate
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get rates route: {str(e)}'
		)
