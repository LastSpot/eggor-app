from app.core.plaid import plaid_client
from plaid.model.products import Products
from plaid.model.country_code import CountryCode
from plaid.model.link_token_create_request import LinkTokenCreateRequest
from plaid.model.link_token_create_request_user import LinkTokenCreateRequestUser
from plaid.model.item_public_token_exchange_request import (
    ItemPublicTokenExchangeRequest,
)
from plaid.model.item_get_request import ItemGetRequest
from plaid.model.institutions_get_by_id_request import InstitutionsGetByIdRequest
from plaid.model.accounts_get_request import AccountsGetRequest
from plaid.model.transactions_sync_request import TransactionsSyncRequest
from plaid.model.sandbox_transactions_create_request import (
    SandboxTransactionsCreateRequest,
)
from fastapi import HTTPException
from app.core.supabase import supabase_client
from app.core.config import settings
from datetime import date
import asyncio
import logging

logger = logging.getLogger(__name__)


async def create_link_token(user_id: str, plaid_access_token: str = None):
    user_model = LinkTokenCreateRequestUser(client_user_id=str(user_id))

    # Base parameters for the Plaid link token creation.
    request = LinkTokenCreateRequest(
        user=user_model,
        client_name="Eggor",
        country_codes=[CountryCode("US")],
        language="en",
    )

    # If an access_token is provided, we are in "update mode".
    # Plaid's API requires that 'products' and 'country_codes' are not sent in update mode.
    if plaid_access_token:
        request.access_token = plaid_access_token
    # If no access_token is provided, we are in "create mode".
    else:
        request.products = [
            Products("auth"),
            Products("transactions"),
        ]  # TODO: Add Transfer
        if settings.app_environment == "dev":
            request["webhook"] = (
                "https://bf30bd12acc3.ngrok-free.app/plaid/log-transaction"  # TODO: update webhook
            )
        else:
            request["webhook"] = "https://api.eggor.app/plaid/log-transaction"

    try:
        response = plaid_client.link_token_create(request)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in create link token service: {str(e)}"
        )


async def exchange_public_token(user_id: str, public_token: str):
    try:
        # Exchange public token for access token
        exchange_request = ItemPublicTokenExchangeRequest(public_token=public_token)
        exchange_response = plaid_client.item_public_token_exchange(exchange_request)

        # Get item details
        item_response = await get_item(exchange_response.access_token)

        # Get institution details
        institution_response = await get_institution(item_response.item.institution_id)

        # Initiate transactions sync
        transactions_response = await transactions_sync(exchange_response.access_token)

        # Item details
        item_data = {
            "user_id": user_id,
            "access_token": exchange_response.access_token,
            "item_id": item_response.item.item_id,
            "institution_id": item_response.item.institution_id,
            "institution_name": institution_response.institution.name,
            "institution_logo": institution_response.institution.logo,
            "institution_color": institution_response.institution.primary_color,
            "cursor": transactions_response.next_cursor,
        }

        # Store item details in Supabase
        supabase_client.table("plaid_items").upsert(
            item_data, on_conflict="user_id,institution_id"
        ).execute()

        return
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in exchange public token service: {str(e)}"
        )


async def get_item(access_token: str):
    try:
        request = ItemGetRequest(access_token=access_token)
        response = plaid_client.item_get(request)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in get item service: {str(e)}"
        )


async def get_institution(id: str):
    try:
        request = InstitutionsGetByIdRequest(
            institution_id=id,
            country_codes=[CountryCode("US")],
            options={"include_optional_metadata": True},
        )
        response = plaid_client.institutions_get_by_id(request)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in get institution service: {str(e)}"
        )


async def get_accounts(user_id: str):
    try:
        items_response = (
            supabase_client.table("plaid_items")
            .select(
                "institution_id, institution_name, institution_logo, institution_color, access_token"
            )
            .eq("user_id", user_id)
            .execute()
        )

        if not items_response.data:
            return []

        data = items_response.data

        for item in data:
            request = AccountsGetRequest(access_token=item["access_token"])
            response = plaid_client.accounts_get(request)
            item["accounts"] = [account.to_dict() for account in response.accounts]

        return data
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in get accounts service: {str(e)}"
        )


async def transactions_sync(access_token: str, cursor: str = None):
    try:
        params = {"access_token": access_token}
        if cursor:
            params["cursor"] = cursor

        request = TransactionsSyncRequest(**params)
        response = plaid_client.transactions_sync(request)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Error in transactions sync service: {str(e)}",
        )


async def log_transaction(item_id: str):
    BATCH_SIZE = 25

    try:
        response = (
            supabase_client.table("plaid_items")
            .select("*")
            .eq("item_id", item_id)
            .single()
            .execute()
        )
        user_id = response.data["user_id"]
        cursor = response.data["cursor"]

        added = []
        modified = []
        removed = []  # Removed transaction ids
        has_more = True

        while has_more:
            transactions_response = await transactions_sync(
                response.data["access_token"], cursor
            )
            cursor = transactions_response.next_cursor
            has_more = transactions_response.has_more

            added.extend(transactions_response.added)
            modified.extend(transactions_response.modified)
            removed.extend(transactions_response.removed)

        # Process added transactions in batches
        for i in range(0, len(added), BATCH_SIZE):
            batch = added[i : i + BATCH_SIZE]
            await asyncio.gather(
                *(process_added_transaction(txn, user_id) for txn in batch)
            )

        # TODO: Process modified transactions

        # TODO: Process removed transactions

        return {"added": added, "modified": modified, "removed": removed}
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in log transaction service: {str(e)}"
        )


async def create_sandbox_transaction():
    access_token = "access-sandbox-ea77c144-9a75-4818-8557-a766d48ea154"

    request = SandboxTransactionsCreateRequest(
        access_token=access_token,
        transactions=[
            {
                "amount": 100.50,
                "date_posted": date.fromisoformat("2025-08-02"),
                "date_transacted": date.fromisoformat("2025-08-01"),
                "description": "Tim Hortons",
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


async def process_added_transaction(transaction, user_id):
    try:
        if transaction.pending:
            return

        transaction_id = transaction.transaction_id
        amount = transaction.amount
        date = transaction.date  # When the transaction is posted/confirmed
        authorized_date = (
            transaction.authorized_date
        )  # When the transaction is authorized
        location_name = transaction.merchant_name
        address = transaction.location.address
        city = transaction.location.city
        state = transaction.location.region
        zipcode = transaction.location.postal_code
        country = transaction.location.country
        latitude = transaction.location.latitude
        longitude = transaction.location.longitude

        response = supabase_client.rpc(
            "is_partner_location_match",
            {
                "p_name": location_name,
                "p_address": address,
                "p_city": city,
                "p_state": state,
                "p_zipcode": zipcode,
                "p_country": country,
                "p_latitude": latitude,
                "p_longitude": longitude,
            },
            get=True,
        ).execute()

        location_id = response.data[0] if response.data else None

        if location_id:
            supabase_client.table("transactions").insert(
                {
                    "user_id": user_id,
                    "transaction_id": transaction_id,
                    "amount": amount,
                    "authorized_date": authorized_date,
                    "posted_date": date,
                    "location_id": location_id,
                    "location_name": location_name,
                    "street_address": address,
                    "city": city,
                    "state": state,
                    "zipcode": zipcode,
                    "country": country,
                    "latitude": latitude,
                    "longitude": longitude,
                }
            ).execute()
            await modify_user_balance(user_id, amount)
        else:
            logger.info(
                f"No matching partner location for transaction {transaction_id}"
            )
    except Exception as e:
        logger.error(
            f"Failed to process transaction {getattr(transaction, 'transaction_id', 'unknown')}: {e}"
        )


async def modify_user_balance(user_id: str, amount: float):
    try:
        current_balance_response = (
            supabase_client.table("balances")
            .select("balance")
            .eq("id", user_id)
            .limit(1)
            .single()
            .execute()
        )
        balance = current_balance_response.data["balance"]
        supabase_client.table("balances").upsert({"balance": balance + amount}).eq(
            "id", user_id
        ).execute()
        return
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in modify user balance service: {str(e)}"
        )
