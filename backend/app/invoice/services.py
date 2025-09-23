from fastapi import HTTPException

from app.core.supabase import merchant_supabase_client


async def insert_invoice_item(item_id: str, location_id: int):
	try:
		merchant_supabase_client.table('invoice_items').insert(
			{
				'item_id': item_id,
				'location_id': location_id,
			}
		).execute()
	except Exception as e:
		raise HTTPException(
			status_code=400, detail=f'Error in insert invoice item service: {str(e)}'
		)
