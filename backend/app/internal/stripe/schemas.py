from pydantic import BaseModel


class DeleteAccount(BaseModel):
	account_id: str
