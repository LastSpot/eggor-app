from fastapi import APIRouter, Request

from app.core.config import limiter, settings
from app.plaid.schemas import (
	SyncUpdatesWebhook,
)
from app.transactions.services import log_transaction


plaid_webhooks_router = APIRouter()


@plaid_webhooks_router.post('/log-transaction')
@limiter.exempt
async def log_transaction_route(
	request: Request, sync_updates_webhook: SyncUpdatesWebhook
):
	if sync_updates_webhook.webhook_type != 'TRANSACTIONS':
		return {'message': 'Not a transaction webhook'}

	if sync_updates_webhook.webhook_code != 'SYNC_UPDATES_AVAILABLE':
		return {
			'message': f'Not interested in this webhook - {sync_updates_webhook.webhook_code}'
		}

	if (
		settings.app_environment == 'prod'
		and sync_updates_webhook.environment != 'production'
	):
		return {'message': 'Not a production webhook'}

	await log_transaction(sync_updates_webhook.item_id)

	return {
		'message': 'Transaction logged',
		'webhook_code': sync_updates_webhook.webhook_code,
		'item_id': sync_updates_webhook.item_id,
	}
