from pydantic import BaseModel


class CashbackRate(BaseModel):
	rate: str
	weekday: str
