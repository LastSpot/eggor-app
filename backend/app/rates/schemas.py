from pydantic import BaseModel


class CashbackRate(BaseModel):
	cashback: int
	total: int
	weekday: str
