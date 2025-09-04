from typing import List, Optional

from fastapi import APIRouter, HTTPException, Request

from app.core.config import limiter
from app.core.security import validate_user
from app.plaid.schemas import (
	CreateLinkToken,
	ExchangePublicToken,
	GetAccountsResponse,
	RemoveItem,
)
from app.plaid.services import (
	create_link_token,
	get_access_token_by_institution_id,
	get_accounts,
	remove_item,
	success_link,
)


plaid_router = APIRouter()


@plaid_router.post('/create-link-token')
async def create_link_token_route(
	request: Request,
	user_data: validate_user,
	create_link_token_data: Optional[CreateLinkToken] = None,
):
	params = {'user_id': user_data['user_id']}

	try:
		if create_link_token_data and create_link_token_data.plaid_access_token:
			params['plaid_access_token'] = create_link_token_data.plaid_access_token

		token_data = await create_link_token(**params)

		return {'link_token': token_data.link_token}
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in create link token route: {str(e)}'
		)


@plaid_router.post('/exchange-public-token')
@limiter.limit('10/minute')
async def exchange_public_token_route(
	request: Request,
	user_data: validate_user,
	exchange_public_token_data: ExchangePublicToken,
):
	try:
		response = await success_link(
			user_data['user_id'],
			exchange_public_token_data.institution_id,
			exchange_public_token_data.public_token,
		)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in exchange public token route: {str(e)}'
		)


@plaid_router.get('/get-accounts', response_model=List[GetAccountsResponse])
async def get_accounts_route(request: Request, user_data: validate_user):
	try:
		response = await get_accounts(user_data['user_id'])
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get accounts route: {str(e)}'
		)


@plaid_router.get('/get-access-token/{institution_id}')
async def get_access_token_route(
	request: Request, user_data: validate_user, institution_id: str
):
	try:
		response = await get_access_token_by_institution_id(
			institution_id, user_data['user_id']
		)
		return response
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in get access token route: {str(e)}'
		)


@plaid_router.post('/unlink-item')
async def unlink_item_route(
	request: Request, user_data: validate_user, remove_item_data: RemoveItem
):
	try:
		await remove_item(user_data['user_id'], remove_item_data.institution_id)
		return
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in unlink item route: {str(e)}'
		)
