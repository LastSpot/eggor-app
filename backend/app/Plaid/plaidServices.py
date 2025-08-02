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
from fastapi import HTTPException
from app.core.supabase import supabase_client
import pprint


async def create_link_token(user_id: str, plaid_access_token: str = None):
    user_model = LinkTokenCreateRequestUser(client_user_id=str(user_id))

    # Base parameters for the Plaid link token creation.
    request = LinkTokenCreateRequest(
        user=user_model,
        client_name="Eggor",
        country_codes=[CountryCode("US")],
        language="en",
        transactions={"days_requested": 1},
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
        # request["webhook"] = ""

    try:
        response = plaid_client.link_token_create(request)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in create link token service: {str(e)}"
        )


async def exchange_public_token(user_id: str, public_token: str):
    try:
        exchange_request = ItemPublicTokenExchangeRequest(public_token=public_token)
        exchange_response = plaid_client.item_public_token_exchange(exchange_request)

        item_get_request = ItemGetRequest(access_token=exchange_response.access_token)
        item_response = plaid_client.item_get(item_get_request)

        institution_request = InstitutionsGetByIdRequest(
            institution_id=item_response.item.institution_id,
            country_codes=[CountryCode("US")],
            options={"include_optional_metadata": True},
        )
        institution_response = plaid_client.institutions_get_by_id(institution_request)

        data = {
            "user_id": user_id,
            "access_token": exchange_response.access_token,
            "item_id": item_response.item.item_id,
            "institution_id": item_response.item.institution_id,
            "institution_name": institution_response.institution.name,
            "institution_logo": institution_response.institution.logo,
            "institution_color": institution_response.institution.primary_color,
        }

        supabase_client.table("plaid_items").upsert(
            data, on_conflict="user_id,institution_id"
        ).execute()

        return
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in exchange public token service: {str(e)}"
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
