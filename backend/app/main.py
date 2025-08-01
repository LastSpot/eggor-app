from fastapi import FastAPI
from app.core.config import settings
from app.Plaid.plaidRoutes import plaidRouter
from app.User.userRoutes import userRouter

app = FastAPI()

app.include_router(plaidRouter, prefix="/plaid", tags=["Plaid"])
app.include_router(userRouter, prefix="/user", tags=["User"])


@app.get("/info")
async def info():
    return {
        "api_name": settings.app_name,
        "api_version": settings.app_version,
        "app_environment": settings.app_environment,
    }


@app.get("/")
async def root():
    return {"message": "Hello World"}
