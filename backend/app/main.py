from fastapi import Depends, FastAPI, Request
from starlette.responses import FileResponse, JSONResponse, PlainTextResponse

from app.core.config import settings, limiter

from app.Plaid.plaidRoutes import plaidRouter
from app.User.userRoutes import userRouter
from app.Plaid.plaidWebhooks import plaidWebhooksRouter
from app.Plaid.Sandbox.plaidSandboxWebhooks import plaidSandboxWebhooksRouter

from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware

import logging

from app.core.logging_config import setup_logging
from app.core.security import get_current_user
from app.core.middleware import LoggingMiddleware

setup_logging()
logger = logging.getLogger(__name__)
logger.info("🚀 Logging working on Railway!")

app = FastAPI()


app.state.limiter = limiter

# Add the development logging middleware only if the app is in "development" mode
if settings.app_environment == "dev":
    app.add_middleware(LoggingMiddleware)

app.add_middleware(SlowAPIMiddleware)


app.include_router(
    plaidRouter,
    prefix="/plaid",
    tags=["Plaid"],
    dependencies=[Depends(get_current_user)],
)
app.include_router(userRouter, prefix="/user", tags=["User Auth"])
app.include_router(
    plaidWebhooksRouter, prefix="/plaid/webhooks", tags=["Plaid Webhooks"]
)
app.include_router(
    plaidSandboxWebhooksRouter,
    prefix="/plaid/sandbox/webhooks",
    tags=["Plaid Sandbox Webhooks"],
)


# Define custom exception handler for the RateLimitExceeded error.
@app.exception_handler(RateLimitExceeded)
async def custom_rate_limit_exceeded_handler(request: Request, exc: RateLimitExceeded):
    """
    Custom handler to return a specific JSON response when the rate limit is exceeded.
    """
    return JSONResponse(
        status_code=429,
        content={"detail": "Too many requests, rate limit exceeded. Try again later."},
    )


@app.get("/info")
async def info():
    return {
        "api_name": settings.app_name,
        "api_version": settings.app_version,
        "app_environment": settings.app_environment,
    }


@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    return FileResponse("app/favicon.ico")


@app.get("/test-rate-limiter")
@limiter.limit("2/minute")
async def homepage(request: Request):
    return PlainTextResponse("Test Rate Limiter")


@app.get("/")
async def root():
    return {"message": "Welcome to Eggor API!"}
