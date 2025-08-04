from fastapi import APIRouter, HTTPException, Request
from typing import Optional, List
from app.Plaid.plaidServices import (
    create_link_token,
    exchange_public_token,
    get_accounts,
    log_transaction,
    create_sandbox_transaction,
)
from app.Plaid.plaidModels import (
    CreateLinkToken,
    ExchangePublicToken,
    GetAccountsResponse,
    SyncUpdatesWebhook,
)
from app.core.security import validate_user
from app.core.config import limiter

plaidRouter = APIRouter()


@plaidRouter.post("/create-link-token")
async def create_link_token_route(
    request: Request,
    user_id: validate_user,
    create_link_token_data: Optional[CreateLinkToken] = None,
):
    params = {"user_id": user_id}

    try:
        if create_link_token_data and create_link_token_data.plaid_access_token:
            params["plaid_access_token"] = create_link_token_data.plaid_access_token

        token_data = await create_link_token(**params)

        return {"link_token": token_data.link_token}
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in create link token route: {str(e)}"
        )


@plaidRouter.post("/exchange-public-token")
@limiter.limit("10/minute")
async def exchange_public_token_route(
    request: Request,
    user_id: validate_user,
    exchange_public_token_data: ExchangePublicToken,
):
    try:
        response = await exchange_public_token(
            user_id, exchange_public_token_data.public_token
        )
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in exchange public token route: {str(e)}"
        )


@plaidRouter.get("/get-accounts", response_model=List[GetAccountsResponse])
async def get_accounts_route(request: Request, user_id: validate_user):
    try:
        response = await get_accounts(user_id)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in get accounts route: {str(e)}"
        )


@plaidRouter.post("/log-transaction")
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


@plaidRouter.post("/sandbox/create-transaction")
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
