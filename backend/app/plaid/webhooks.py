import logging

from fastapi import APIRouter, Request
from rq import Retry

from app.core.config import limiter
from app.plaid.schemas import (
	SyncUpdatesWebhook,
)
from app.plaid.services import check_item_exists
from app.tasks.jobs import log_transaction_job
from app.tasks.queue import transactions_queue


plaid_webhooks_router = APIRouter()

logger = logging.getLogger(__name__)


@plaid_webhooks_router.post('/log-transaction')
@limiter.exempt
async def log_transaction_route(
	request: Request, sync_updates_webhook: SyncUpdatesWebhook
):
	if sync_updates_webhook.webhook_type != 'TRANSACTIONS':
		response_payload = {
			'message': 'Not a transaction webhook',
			'item_id': sync_updates_webhook.item_id,
		}
		logger.info(
			'POST /plaid/webhooks/log-transaction response: %s', response_payload
		)
		return response_payload

	if sync_updates_webhook.webhook_code != 'SYNC_UPDATES_AVAILABLE':
		response_payload = {
			'message': f'Not interested in this webhook - {sync_updates_webhook.webhook_code}',
			'item_id': sync_updates_webhook.item_id,
		}
		logger.info(
			'POST /plaid/webhooks/log-transaction response: %s', response_payload
		)
		return response_payload

	item_exists = await check_item_exists(sync_updates_webhook.item_id)

	if not item_exists:
		response_payload = {
			'message': 'Item not found in database',
			'environment': sync_updates_webhook.environment,
			'item_id': sync_updates_webhook.item_id,
		}
		logger.info(
			'POST /plaid/webhooks/log-transaction response: %s', response_payload
		)
		return response_payload

	transactions_queue.enqueue(
		log_transaction_job,
		sync_updates_webhook.item_id,
		retry=Retry(max=5, interval=[10, 30, 60, 300, 900]),
		result_ttl=3600,
	)

	response_payload = {
		'message': 'Transaction logging queued',
		'webhook_code': sync_updates_webhook.webhook_code,
		'item_id': sync_updates_webhook.item_id,
	}
	logger.info('POST /plaid/webhooks/log-transaction response: %s', response_payload)
	return response_payload
