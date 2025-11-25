import logging

from fastapi import Depends, FastAPI, HTTPException, Request
from redis.exceptions import RedisError
import sentry_sdk
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from starlette.responses import FileResponse, JSONResponse, PlainTextResponse

from app.core.config import limiter, settings
from app.core.logging_config import setup_logging

# from app.core.middleware import LoggingMiddleware
from app.core.security import get_current_user
from app.fluz.routes import fluz_router
from app.internal.merchant.routes import merchant_router
from app.internal.plaid.routes import plaid_internal_router
from app.internal.security import validate_internal_secret_key
from app.internal.stripe.routes import stripe_internal_router
from app.payout.routes import payout_router
from app.plaid.routes import plaid_router
from app.plaid.sandbox.routes import plaid_sandbox_router
from app.rates.routes import rates_router
from app.transactions.routes import transactions_router
from app.users.routes import user_router


setup_logging()
logger = logging.getLogger(__name__)
logger.info('🚀 Logging working on Railway!')

sentry_sdk.init(
	dsn='https://f95ca65c3807c285fc7355815505c9be@o4509786810744832.ingest.us.sentry.io/4509799628210176',
	# Add data like request headers and IP for users,
	# see https://docs.sentry.io/platforms/python/data-management/data-collected/ for more info
	send_default_pii=True,
	# Set traces_sample_rate to 1.0 to capture 100%
	# of transactions for tracing.
	traces_sample_rate=1.0,
	# Set profile_session_sample_rate to 1.0 to profile 100%
	# of profile sessions.
	profile_session_sample_rate=1.0,
	# Set profile_lifecycle to "trace" to automatically
	# run the profiler on when there is an active transaction
	profile_lifecycle='trace',
)

app = FastAPI()


app.state.limiter = limiter

# Add the development logging middleware only if the app is in "development" mode
# if settings.app_environment == 'dev':
# 	app.add_middleware(LoggingMiddleware)

app.add_middleware(SlowAPIMiddleware)

# Routes
app.include_router(user_router, prefix='/user', tags=['User Auth'])

app.include_router(
	plaid_router,
	prefix='/plaid',
	tags=['Plaid'],
	dependencies=[Depends(get_current_user)],
)

app.include_router(transactions_router, prefix='/transactions', tags=['Transactions'])

app.include_router(
	payout_router,
	prefix='/payout',
	tags=['Payout'],
	dependencies=[Depends(get_current_user)],
)

app.include_router(
	rates_router,
	prefix='/rates',
	tags=['Rates'],
)

app.include_router(
	fluz_router,
	prefix='/fluz',
	tags=['Fluz'],
	# dependencies=[Depends(get_current_user)],
)

app.include_router(
	plaid_sandbox_router,
	prefix='/plaid/sandbox',
	tags=['Plaid Sandbox'],
	dependencies=[Depends(validate_internal_secret_key)],
)

app.include_router(
	plaid_internal_router,
	prefix='/internal',
	tags=['Internal Plaid'],
	dependencies=[Depends(validate_internal_secret_key)],
)

app.include_router(
	stripe_internal_router,
	prefix='/internal',
	tags=['Internal Stripe'],
	dependencies=[Depends(validate_internal_secret_key)],
)

app.include_router(
	merchant_router,
	prefix='/internal',
	tags=['Internal Merchant'],
	dependencies=[Depends(validate_internal_secret_key)],
)


# Define custom exception handler for the RateLimitExceeded error.
@app.exception_handler(RateLimitExceeded)
async def custom_rate_limit_exceeded_handler(request: Request, exc: RateLimitExceeded):
	"""
	Custom handler to return a specific JSON response when the rate limit is exceeded.
	"""
	return HTTPException(
		status_code=429,
		content={'detail': 'Too many requests, rate limit exceeded. Try again later.'},
	)


@app.exception_handler(RedisError)
async def redis_unavailable_handler(request, exc):
	return JSONResponse({'error': 'Redis is not on right now'}, status_code=503)


@app.get('/info')
async def info():
	return {
		'api_name': settings.app_name,
		'app_environment': settings.app_environment,
	}


@app.get('/favicon.ico', include_in_schema=False)
async def favicon():
	return FileResponse('app/favicon.ico')


@app.get('/test-rate-limiter')
@limiter.limit('2/minute')
async def homepage(request: Request):
	return PlainTextResponse('Test Rate Limiter')


@app.get('/health', tags=['Health'])
async def health_check():
	"""
	Health check endpoint to verify that the service is up and running.
	"""
	return {'status': 'ok'}


@app.get('/')
async def root():
	return {'message': 'Welcome to Eggor API!'}
