from fastapi import APIRouter, HTTPException, Request

from app.core.config import limiter
from app.core.security import validate_user
from app.users.schemas import UserLogIn
from app.users.services import delete_user, log_in


user_router = APIRouter()


@user_router.post('/log-in')
@limiter.limit('1/minute')
async def log_in_route(request: Request, user_credentials: UserLogIn):
	try:
		response = await log_in(user_credentials.email, user_credentials.password)
		return response
	except Exception as e:
		raise HTTPException(status_code=400, detail=f'Error in log in route: {str(e)}')


@user_router.delete('/delete')
@limiter.limit('5/minute')
async def delete_user_route(request: Request, user_data: validate_user):
	try:
		response = await delete_user(user_data['user_id'])
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in delete user route: {str(e)}'
		)
