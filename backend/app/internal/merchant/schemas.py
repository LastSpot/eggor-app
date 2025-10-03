from pydantic import BaseModel


class Merchant(BaseModel):
	name: str
	email: str
	location_id: int
