from fastapi import APIRouter, HTTPException, Request

from app.core.config import limiter
from app.plaid.sandbox.services import create_sandbox_transaction


plaid_sandbox_webhooks_router = APIRouter()


@plaid_sandbox_webhooks_router.post('/create-transaction')
@limiter.exempt
async def create_sandbox_transaction_route(request: Request):
	try:
		await create_sandbox_transaction()
		return {'message': 'Transaction created'}
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in create sandbox transaction route: {str(e)}',
		)
