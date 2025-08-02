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
from fastapi import HTTPException
from app.core.supabase import supabase_client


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
        request["webhook"] = "https://27af3ab5c8c7.ngrok-free.app/plaid/log-transaction"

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


async def transactions_sync(access_token: str):
    try:
        request = TransactionsSyncRequest(access_token=access_token)
        response = plaid_client.transactions_sync(request)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Error in initiate transactions sync service: {str(e)}",
        )


async def log_transaction():
    return {"message": "Transaction logged"}
