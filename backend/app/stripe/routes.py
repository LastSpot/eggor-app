from fastapi import APIRouter, HTTPException, Request

from app.core.security import validate_user
from app.stripe.schemas import TransferPayout
from app.stripe.services import create_account, transfer_payout


stripe_router = APIRouter()


@stripe_router.post('/create-stripe-account')
async def create_stripe_account_route(
	request: Request,
	user_data: validate_user,
):
	try:
		response = await create_account(user_data['user_id'], user_data['email'])
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error creating stripe account: {str(e)}'
		)


@stripe_router.post('/transfer-payout')
async def transfer_payout_route(
	request: Request,
	user_data: validate_user,
	transfer_payout_data: TransferPayout,
):
	try:
		response = await transfer_payout(
			user_data['user_id'], transfer_payout_data.amount
		)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error getting stripe account: {str(e)}'
		)
