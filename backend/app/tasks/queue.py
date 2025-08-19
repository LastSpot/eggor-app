import logging

from redis import Redis
from rq import Queue

from app.core.config import settings


logger = logging.getLogger(__name__)


def create_redis_connection():
	return Redis.from_url(
		settings.redis_url,
		ssl=settings.redis_url.startswith('rediss://'),
		ssl_cert_reqs=None,
	)


redis_conn = create_redis_connection()
transactions_queue = Queue('transactions', connection=redis_conn, default_timeout=600)
