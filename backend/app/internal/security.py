from fastapi import Header, HTTPException

from app.core.config import settings


def validate_internal_secret_key(
	secret_key: str = Header(..., convert_underscores=False),
):
	if secret_key != settings.internal_secret_key:
		raise HTTPException(status_code=401, detail='Invalid secret key')

	return True
