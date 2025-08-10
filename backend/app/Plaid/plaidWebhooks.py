from fastapi import APIRouter, Request
from app.core.config import limiter
from app.Plaid.plaidModels import (
	SyncUpdatesWebhook,
)
from app.Plaid.plaidServices import (
	log_transaction,
)


plaidWebhooksRouter = APIRouter()


@plaidWebhooksRouter.post('/log-transaction')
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

	await log_transaction(sync_updates_webhook.item_id)

	return {
		'message': 'Transaction logged',
		'webhook_code': sync_updates_webhook.webhook_code,
	}
