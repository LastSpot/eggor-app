import stripe

from app.core.config import settings


if settings.app_environment == 'prod':
	stripe.api_key = settings.stripe_production_key
else:
	stripe.api_key = settings.stripe_sandbox_key
