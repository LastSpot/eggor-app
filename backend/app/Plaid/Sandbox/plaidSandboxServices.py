from app.core.plaid import plaid_client
from plaid.model.sandbox_transactions_create_request import (
    SandboxTransactionsCreateRequest,
)
from datetime import date


async def create_sandbox_transaction():
    access_token = "access-sandbox-9c35a1cf-f71b-4585-adbd-aae4f6166dc4"

    request = SandboxTransactionsCreateRequest(
        access_token=access_token,
        transactions=[
            {
                "amount": 100.50,
                "date_posted": date.fromisoformat("2025-08-02"),
                "date_transacted": date.fromisoformat("2025-08-01"),
                "description": "Tim Hortons",
                "location": {
                    "address": {
                        "street": "123 Main St",
                        "city": "Toronto",
                        "state": "ON",
                        "postal_code": "M5V 3L9",
                        "country": "CA",
                    },
                },
            },
            # {
            #     "amount": -25.75,
            #     "date_posted": date.fromisoformat("2025-08-02"),
            #     "date_transacted": date.fromisoformat("2025-08-02"),
            #     "description": "BestBuy",
            #     "iso_currency_code": "CAD",
            # },
        ],
    )
    plaid_client.sandbox_transactions_create(request)
    return
