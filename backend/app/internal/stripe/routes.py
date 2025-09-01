from fastapi import APIRouter, Request

from app.core.config import limiter
from app.internal.stripe.schemas import DeleteAccount


stripe_internal_router = APIRouter(prefix='/stripe')


@stripe_internal_router.post('/delete-account')
@limiter.limit('10/minute')
async def delete_account(request: Request, delete_account_data: DeleteAccount):
	pass
