from fastapi import APIRouter, HTTPException, Request
from app.core.config import limiter
from app.Plaid.plaidModels import (
    SyncUpdatesWebhook,
)
from app.Plaid.plaidServices import (
    log_transaction,
    create_sandbox_transaction,
)


plaidWebhooksRouter = APIRouter()


@plaidWebhooksRouter.post("/log-transaction")
@limiter.exempt
async def log_transaction_route(
    request: Request, sync_updates_webhook: SyncUpdatesWebhook
):
    if sync_updates_webhook.webhook_type != "TRANSACTIONS":
        return {"message": "Not a transaction webhook"}

    if sync_updates_webhook.webhook_code != "SYNC_UPDATES_AVAILABLE":
        return {"message": "Not interested in this webhook"}

    await log_transaction(sync_updates_webhook.item_id)

    return {"message": "Transaction logged"}


@plaidWebhooksRouter.post("/sandbox/create-transaction")
@limiter.exempt
async def create_sandbox_transaction_route(request: Request):
    try:
        await create_sandbox_transaction()
        return {"message": "Transaction created"}
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Error in create sandbox transaction route: {str(e)}",
        )
