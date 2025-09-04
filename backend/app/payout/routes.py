from fastapi import APIRouter, HTTPException, Request

from app.core.security import validate_user
from app.payout.schemas import SetupPayoutAccount
from app.payout.services import set_up_payout, update_payout_account


payout_router = APIRouter()


@payout_router.post('/set-up')
async def set_up_payout_route(
	request: Request, user_data: validate_user, payout_data: SetupPayoutAccount
):
	try:
		onboarding_link = await set_up_payout(
			user_data['user_id'],
			user_data['email'],
			payout_data.item_id,
			payout_data.account_id,
		)

		return {
			'onboarding_link': onboarding_link,
			'message': 'Payout set up successfully',
		}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in set up payout route: {str(e)}'
		)


@payout_router.get('/update-account')
async def update_payout_route(request: Request, user_data: validate_user):
	try:
		await update_payout_account(user_data['user_id'])
		return {'message': 'Payout updated successfully'}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in update payout route: {str(e)}'
		)
