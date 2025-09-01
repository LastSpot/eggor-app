from pydantic import BaseModel


class DeleteItem(BaseModel):
	access_token: str
