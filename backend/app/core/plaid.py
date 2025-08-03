from app.core.config import settings
import plaid
from plaid.api import plaid_api

if settings.app_environment == "production":
    environment = plaid.Environment.Production
    secret = settings.plaid_production_secret
else:
    environment = plaid.Environment.Sandbox
    secret = settings.plaid_sandbox_secret

configuration = plaid.Configuration(
    host=environment,
    api_key={
        "clientId": settings.plaid_client_id,
        "secret": secret,
    },
)

api_client = plaid.ApiClient(configuration)
plaid_client = plaid_api.PlaidApi(api_client)
