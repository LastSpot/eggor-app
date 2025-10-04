from datetime import datetime

from fastapi import APIRouter, HTTPException, Request

from app.internal.merchant.schemas import Merchant
from app.internal.merchant.services import create_merchant, send_invoices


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


@merchant_router.get('/send-invoices')
async def send_invoices_route(request: Request):
	try:
		now = datetime.now()
		current_weekday = now.weekday()
		minutes_since_midnight = now.hour * 60 + now.minute
		# Allow only on Monday between 00:00 and 00:05 (server time)
		if current_weekday == 0 and 0 <= minutes_since_midnight <= 5:
			await send_invoices()
			return {'message': 'Invoices sent'}
		else:
			return {
				'message': 'Invoices can only be sent on Monday between 00:00 and 00:05 (server time)'
			}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in send invoices route: {str(e)}'
		)
