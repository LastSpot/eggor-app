from fastapi import APIRouter, HTTPException, Request

from app.core.config import limiter
from app.internal.plaid.schemas import DeleteItem
from app.internal.plaid.services import remove_item


plaid_internal_router = APIRouter(prefix='/plaid')


@plaid_internal_router.post('/remove-item')
@limiter.limit('10/minute')
async def remove_item_route(request: Request, remove_item_data: DeleteItem):
	try:
		await remove_item(remove_item_data.access_token)
		return {'message': 'Item removed successfully'}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in remove item route: {str(e)}'
		)
