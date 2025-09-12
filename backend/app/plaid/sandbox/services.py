from datetime import date, timedelta
import random

from fastapi import HTTPException
from plaid.model.sandbox_transactions_create_request import (
	SandboxTransactionsCreateRequest,
)

from app.core.plaid import plaid_client
from app.core.security import decrypt_data
from app.core.supabase import user_supabase_client


async def create_sandbox_transaction():
	response = (
		user_supabase_client.table('dev_plaid_items')
		.select('access_token')
		.eq('institution_name', 'First Platypus Bank')
		.limit(1)
		.maybe_single()
		.execute()
	)

	if not response.data:
		raise HTTPException(
			status_code=404,
			detail='No access token found for First Platypus Bank',
		)

	access_token = decrypt_data(response.data['access_token'])

	transacted_date = date.today() - timedelta(days=random.randint(0, 6))
	posted_date = transacted_date + timedelta(days=2)

	request = SandboxTransactionsCreateRequest(
		access_token=access_token,
		transactions=[
			{
				'amount': 100.50,
				'date_posted': posted_date,
				'date_transacted': transacted_date,
				'description': 'Tim Hortons',
			},
			# {
			# 	'amount': -25.75,
			# 	'date_posted': date.fromisoformat('2025-08-07'),
			# 	'date_transacted': date.fromisoformat('2025-08-04'),
			# 	'description': 'BestBuy',
			# },
		],
	)

	try:
		plaid_client.sandbox_transactions_create(request)
		return {'message': 'Sandbox transaction created'}
	except Exception as e:
		raise HTTPException(
			status_code=400,
			detail=f'Error in create sandbox transaction route: {str(e)}',
		)
