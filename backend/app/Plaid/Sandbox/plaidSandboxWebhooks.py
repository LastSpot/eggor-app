from fastapi import APIRouter, HTTPException, Request
from app.core.config import limiter
from app.Plaid.Sandbox.plaidSandboxServices import create_sandbox_transaction


plaidSandboxWebhooksRouter = APIRouter()


@plaidSandboxWebhooksRouter.post("/create-transaction")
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
