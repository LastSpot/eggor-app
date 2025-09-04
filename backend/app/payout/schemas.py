from pydantic import BaseModel


class Payout(BaseModel):
	amount: int


class SetupPayoutAccount(BaseModel):
	item_id: str
	account_id: str


class UpdatePayoutAccount(BaseModel):
	account_id: str
	access_token: str
	institution_name: str
