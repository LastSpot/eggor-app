from pydantic import BaseModel


class UserLogIn(BaseModel):
    email: str
    password: str


class UserDelete(BaseModel):
    id: str
