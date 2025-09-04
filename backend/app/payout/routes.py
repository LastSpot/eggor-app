from fastapi import APIRouter, HTTPException, Request

from app.core.security import validate_user
from app.payout.services import (
	get_payout_account,
	set_up_payout,
	update_payout_account,
	create_payout_transfer,
)
from app.payout.schemas import Payout


payout_router = APIRouter()


@payout_router.get('/set-up')
async def set_up_payout_route(request: Request, user_data: validate_user):
	try:
		onboarding_link = await set_up_payout(
			user_data['user_id'],
			user_data['email'],
		)

		return {
			'onboarding_link': onboarding_link['url'],
			'message': f'Stripe onboarding link generated successfully for user with email {user_data["email"]}',
		}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in set up payout route: {str(e)}'
		)


@payout_router.get('/account')
async def get_payout_account_route(request: Request, user_data: validate_user):
	try:
		payout_account = await get_payout_account(user_data['user_id'])
		return payout_account
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get payout account route: {str(e)}'
		)


@payout_router.get('/update')
async def update_payout_route(request: Request, user_data: validate_user):
	try:
		login_link = await update_payout_account(user_data['user_id'])
		return {
			'update_account_link': login_link['url'],
			'message': f'Stripe update account link generated successfully for user with email {user_data["email"]}',
		}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in update payout route: {str(e)}'
		)


@payout_router.post('/create-transfer')
async def create_payout_transfer_route(
	request: Request, user_data: validate_user, payout_data: Payout
):
	try:
		await create_payout_transfer(user_data['user_id'], payout_data.amount)
		return {
			'message': f'Payout transfer created successfully for user with email {user_data["email"]}',
		}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create payout transfer route: {str(e)}'
		)
