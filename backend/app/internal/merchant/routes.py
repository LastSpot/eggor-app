from fastapi import APIRouter, HTTPException, Request

from app.internal.merchant.schemas import Merchant
from app.internal.merchant.services import create_merchant


merchant_router = APIRouter(prefix='/merchant')


@merchant_router.post('/create')
async def create_merchant_route(request: Request, merchant_data: Merchant):
	try:
		await create_merchant(
			merchant_data.name, merchant_data.email, merchant_data.location_id
		)
		return {'message': 'Merchant created'}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create merchant route: {str(e)}'
		)
