import json
from fastapi import FastAPI, Request
from starlette.responses import FileResponse, Response, JSONResponse, PlainTextResponse
from app.core.config import settings, limiter
from app.Plaid.plaidRoutes import plaidRouter
from app.User.userRoutes import userRouter

from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware


app = FastAPI()


app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
app.add_middleware(SlowAPIMiddleware)

# @app.middleware("http")
# async def dev_logging_middleware(request: Request, call_next):
#     response = await call_next(request)

#     # Do not log for OPTIONS requests
#     if request.method == "OPTIONS":
#         return response

#     response_body = b""
#     async for chunk in response.body_iterator:
#         response_body += chunk

#     print("--- DEV LOG ---")
#     print(f"Path: {request.url.path}")

#     response_text = response_body.decode("utf-8")
#     if response_text:
#         print("Response:")
#         try:
#             # Pretty print if it's JSON
#             response_json = json.loads(response_text)
#             print(json.dumps(response_json, indent=2))
#         except json.JSONDecodeError:
#             # Just print as text if not JSON
#             print(response_text)
#     else:
#         print("Response: (empty)")
#     print("--- END LOG ---")

#     # We need to construct a new response because we've consumed the body.
#     return Response(
#         content=response_body,
#         status_code=response.status_code,
#         headers=dict(response.headers),
#         media_type=response.media_type,
#     )


app.include_router(plaidRouter, prefix="/plaid", tags=["Plaid"])
app.include_router(userRouter, prefix="/user", tags=["User"])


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


@app.get("/home")
@limiter.limit("5/minute")
async def homepage(request: Request):
    return PlainTextResponse("Test Rate Limiter")


@app.get("/")
async def root():
    return {"message": "Welcome to Eggor API!"}
