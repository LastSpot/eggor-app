from pydantic import BaseModel
from typing import Optional, List


class CreateLinkToken(BaseModel):
    plaid_access_token: Optional[str] = None


class ExchangePublicToken(BaseModel):
    public_token: str


class Balance(BaseModel):
    available: Optional[float] = None
    current: float
    iso_currency_code: str
    limit: Optional[float] = None
    unofficial_currency_code: Optional[str] = None


class Account(BaseModel):
    account_id: str
    balances: Balance
    mask: str
    name: str
    official_name: Optional[str] = None
    type: str
    subtype: str
    holder_category: Optional[str] = None


class GetAccountsResponse(BaseModel):
    institution_id: str
    institution_name: str
    institution_logo: Optional[str] = None
    institution_color: Optional[str] = None
    access_token: str
    accounts: List[Account]


class SyncUpdatesWebhook(BaseModel):
    environment: str
    error: Optional[str] = None
    item_id: str
    new_transactions: int
    webhook_code: str
    webhook_type: str
