from pydantic import BaseModel
from typing import Optional


class CreateLinkToken(BaseModel):
    plaid_access_token: Optional[str] = None


class ExchangePublicToken(BaseModel):
    public_token: str


class GetAccounts(BaseModel):
    access_token: str
