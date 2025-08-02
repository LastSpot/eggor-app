import json
from fastapi import FastAPI, Request
from starlette.responses import Response
from app.core.config import settings
from app.Plaid.plaidRoutes import plaidRouter
from app.User.userRoutes import userRouter

app = FastAPI()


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


@app.get("/")
async def root():
    return {"message": "Welcome to Eggor API!"}
