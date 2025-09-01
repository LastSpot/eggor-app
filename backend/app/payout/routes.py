from fastapi import APIRouter, HTTPException, Request

from app.core.security import validate_user
from app.payout.schemas import Payout
from app.payout.services import create_payout, set_up_payout


payout_router = APIRouter()


@payout_router.get('/set-up')
async def set_up_payout_route(request: Request, user_data: validate_user):
	try:
		onboarding_link = await set_up_payout(user_data['user_id'], user_data['email'])
		return {
			'onboarding_link': onboarding_link,
			'message': 'Payout set up successfully',
			'user_id': user_data['user_id'],
			'user_email': user_data['email'],
		}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in set up payout route: {str(e)}'
		)


@payout_router.post('/create-payout')
async def create_payout_route(
	request: Request,
	user_data: validate_user,
	payout_data: Payout,
):
	try:
		await create_payout(user_data['user_id'], payout_data.amount)
		return {'message': 'Payout created successfully'}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create payout route: {str(e)}'
		)
