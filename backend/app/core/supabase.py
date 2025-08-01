from supabase import create_client
from supabase.client import ClientOptions

from app.core.config import settings

supabase_client = create_client(
    settings.supabase_url,
    settings.supabase_service_key,
    options=ClientOptions(
        postgrest_client_timeout=10,
        storage_client_timeout=10,
        schema="public",
    )
)