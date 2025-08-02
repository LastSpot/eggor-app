from fastapi import APIRouter, HTTPException, Request
from app.User.userServices import log_in, delete_user
from app.User.userModels import UserLogIn
from app.core.security import validate_user
from app.core.config import limiter

userRouter = APIRouter()


@userRouter.post("/log-in")
@limiter.limit("10/minute")
async def log_in_route(request: Request, user_credentials: UserLogIn):
    try:
        response = await log_in(user_credentials.email, user_credentials.password)
        return response
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error in log in route: {str(e)}")


@userRouter.delete("/delete")
@limiter.limit("5/minute")
async def delete_user_route(request: Request, user_id: validate_user):
    try:
        response = await delete_user(user_id)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in delete user route: {str(e)}"
        )
