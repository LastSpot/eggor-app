from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict
from slowapi import Limiter
from slowapi.util import get_remote_address


class Settings(BaseSettings):
    app_name: str = "Eggor API"
    admin_email: str
    app_version: str = "1.0.0"
    app_environment: str = "development"

    supabase_url: str
    supabase_service_key: str

    plaid_client_id: str
    plaid_sandbox_secret: str
    plaid_production_secret: str

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


@lru_cache
def get_settings():
    return Settings()


settings = get_settings()
limiter = Limiter(key_func=get_remote_address, default_limits=["100/minute"])
