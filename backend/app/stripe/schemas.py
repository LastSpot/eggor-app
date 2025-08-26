from pydantic import BaseModel


class TransferPayout(BaseModel):
	amount: int
