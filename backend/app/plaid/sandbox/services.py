from datetime import date

from fastapi import HTTPException
from plaid.model.sandbox_transactions_create_request import (
	SandboxTransactionsCreateRequest,
)

from app.core.plaid import plaid_client


async def create_sandbox_transaction():
	access_token = 'access-sandbox-16b1f205-b888-4c09-8ad4-3c2c242da72f'

	request = SandboxTransactionsCreateRequest(
		access_token=access_token,
		transactions=[
			{
				'amount': 100.50,
				'date_posted': date.fromisoformat('2025-08-08'),
				'date_transacted': date.fromisoformat('2025-08-06'),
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
