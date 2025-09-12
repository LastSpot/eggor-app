from pydantic import BaseModel


class Rates(BaseModel):
	cashback: int
	total: int
	weekday: str
