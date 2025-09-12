from supabase import create_client
from supabase.client import ClientOptions

from app.core.config import settings


user_supabase_client = create_client(
	settings.user_supabase_url,
	settings.user_supabase_secret_key,
	options=ClientOptions(
		postgrest_client_timeout=10,
		storage_client_timeout=10,
		schema='public',
	),
)

merchant_supabase_client = create_client(
	settings.merchant_supabase_url,
	settings.merchant_supabase_secret_key,
	options=ClientOptions(
		postgrest_client_timeout=10,
		storage_client_timeout=10,
		schema='public',
	),
)
