from fastapi import APIRouter, HTTPException, Request

from app.core.config import limiter
from app.internal.stripe.schemas import DeleteAccount
from app.internal.stripe.services import delete_stripe_account


stripe_internal_router = APIRouter(prefix='/stripe')


@stripe_internal_router.post('/delete-account')
@limiter.limit('10/minute')
async def delete_account_route(request: Request, delete_account_data: DeleteAccount):
	try:
		await delete_stripe_account(delete_account_data.account_id)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in delete account route: {str(e)}'
		)
	return {'message': 'Stripe account deleted'}
