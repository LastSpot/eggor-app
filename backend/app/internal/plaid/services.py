from fastapi import HTTPException
from plaid.model.item_remove_request import ItemRemoveRequest

from app.core.plaid import plaid_client


async def remove_item(access_token: str):
	try:
		request = ItemRemoveRequest(access_token=access_token)
		plaid_client.item_remove(request)
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in internal remove item service: {str(e)}'
		)
