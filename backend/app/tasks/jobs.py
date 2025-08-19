import asyncio
import logging

from app.transactions.services import log_transaction


logger = logging.getLogger(__name__)


def log_transaction_job(item_id: str):
	asyncio.run(log_transaction(item_id))
