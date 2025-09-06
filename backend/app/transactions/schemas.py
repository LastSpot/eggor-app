from pydantic import BaseModel


class TransactionInsert(BaseModel):
	user_id: str
	transaction_id: str
	amount: float
	cashback_amount: float
	cashback_rate: int
	authorized_date: str
	posted_date: str
	location_id: str
	location_name: str
	street_address: str
	city: str
	state: str
	zipcode: str
	country: str
	latitude: float
	longitude: float


class SyncUpdatesWebhook(BaseModel):
	item_id: str
	webhook_code: str
	webhook_type: str
	environment: str
