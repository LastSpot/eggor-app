from fastapi import APIRouter, HTTPException, Request

from app.fluz.services import FluzServices


fluz_router = APIRouter()
fluz_services = FluzServices()


@fluz_router.get('/catalog')
async def get_catalog_route(request: Request):
	try:
		merchants = await fluz_services.show_merchant_catalog_all()
		return merchants
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get catalog route: {str(e)}'
		)


@fluz_router.get('/offers')
async def get_offers_route(request: Request, merchant_name: str):
	try:
		offers = await fluz_services.get_variable_gift_card_offers(merchant_name)
		return offers
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get offers route: {str(e)}'
		)
