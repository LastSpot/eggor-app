import logging

from fastapi import APIRouter, Request

from app.core.config import limiter, settings
from app.plaid.schemas import (
	SyncUpdatesWebhook,
)
from app.transactions.services import log_transaction


plaid_webhooks_router = APIRouter()

logger = logging.getLogger(__name__)


@plaid_webhooks_router.post('/log-transaction')
@limiter.exempt
async def log_transaction_route(
	request: Request, sync_updates_webhook: SyncUpdatesWebhook
):
	if sync_updates_webhook.webhook_type != 'TRANSACTIONS':
		response_payload = {'message': 'Not a transaction webhook'}
		logger.info(
			'POST /plaid/webhooks/log-transaction response: %s', response_payload
		)
		return response_payload

	if sync_updates_webhook.webhook_code != 'SYNC_UPDATES_AVAILABLE':
		response_payload = {
			'message': f'Not interested in this webhook - {sync_updates_webhook.webhook_code}'
		}
		logger.info(
			'POST /plaid/webhooks/log-transaction response: %s', response_payload
		)
		return response_payload

	if (
		settings.app_environment == 'prod'
		and sync_updates_webhook.environment != 'production'
	):
		response_payload = {'message': 'Not a production webhook'}
		logger.info(
			'POST /plaid/webhooks/log-transaction response: %s', response_payload
		)
		return response_payload

	await log_transaction(sync_updates_webhook.item_id)

	response_payload = {
		'message': 'Transaction logged',
		'webhook_code': sync_updates_webhook.webhook_code,
		'item_id': sync_updates_webhook.item_id,
	}
	logger.info('POST /plaid/webhooks/log-transaction response: %s', response_payload)
	return response_payload
