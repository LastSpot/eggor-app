from fastapi import APIRouter, HTTPException
from typing import Optional
from app.Plaid.plaidServices import create_link_token, exchange_public_token
from app.Plaid.plaidModels import CreateLinkToken, ExchangePublicToken
from app.core.security import validate_user

plaidRouter = APIRouter()


@plaidRouter.post("/create-link-token")
async def create_link_token_route(
    user_id: validate_user, create_link_token_data: Optional[CreateLinkToken] = None
):
    params = {"user_id": user_id}

    try:
        if create_link_token_data and create_link_token_data.plaid_access_token:
            params["plaid_access_token"] = create_link_token_data.plaid_access_token

        token_data = await create_link_token(params)

        return {"link_token": token_data.link_token}
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in create link token route: {str(e)}"
        )


@plaidRouter.post("/exchange-public-token")
async def exchange_public_token_route(
    _: validate_user,
    exchange_public_token_data: ExchangePublicToken,
):
    try:
        response = await exchange_public_token(exchange_public_token_data.public_token)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in exchange public token route: {str(e)}"
        )


@plaidRouter.post("/get-accounts")
async def get_accounts_route():
    return {"message": "Accounts fetched"}


@plaidRouter.post("/log-transaction")
async def log_transaction_route():
    return {"message": "Transaction logged"}
