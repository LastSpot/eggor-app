from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from app.core.supabase import supabase_client


oauth2_scheme = OAuth2PasswordBearer(tokenUrl='login')


async def get_current_user(token: str = Depends(oauth2_scheme)):
	credentials_exception = HTTPException(
		status_code=status.HTTP_401_UNAUTHORIZED,
		detail='Could not validate credentials',
		headers={'WWW-Authenticate': 'Bearer'},
	)

	try:
		response = supabase_client.auth.get_user(token)
		if not response or not response.user:
			raise credentials_exception
		return {'user_id': response.user.id, 'email': response.user.email}
	except Exception:
		raise credentials_exception


validate_user = Annotated[str, Depends(get_current_user)]
