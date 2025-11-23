from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict
from slowapi import Limiter
from slowapi.util import get_remote_address


class Settings(BaseSettings):
	app_name: str = 'Eggor API'
	app_environment: str = 'dev'

	user_supabase_url: str
	user_supabase_secret_key: str

	merchant_supabase_url: str
	merchant_supabase_secret_key: str

	plaid_client_id: str
	plaid_sandbox_secret: str
	plaid_production_secret: str

	redis_url: str

	stripe_sandbox_key: str
	stripe_production_key: str

	fluz_api_key: str
	fluz_business_account_id: str
	fluz_user_id: str

	test_fluz_api_key: str
	test_fluz_business_account_id: str
	test_fluz_user_id: str

	internal_secret_key: str
	internal_encryption_key: str

	model_config = SettingsConfigDict(
		env_file='.env',
		env_file_encoding='utf-8',
		extra='ignore',
	)


@lru_cache
def get_settings():
	return Settings()


settings = get_settings()
limiter = Limiter(key_func=get_remote_address, default_limits=['100/minute'])
