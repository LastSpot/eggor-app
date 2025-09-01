from pydantic import BaseModel


class Payout(BaseModel):
	amount: int
