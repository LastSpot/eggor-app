import base64
import os
from typing import Annotated

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from app.core.config import settings
from app.core.supabase import user_supabase_client


oauth2_scheme = OAuth2PasswordBearer(tokenUrl='login')

raw_key = base64.b64decode(settings.internal_encryption_key)
aesgcm = AESGCM(raw_key)


async def get_current_user(token: str = Depends(oauth2_scheme)):
	credentials_exception = HTTPException(
		status_code=status.HTTP_401_UNAUTHORIZED,
		detail='Could not validate credentials',
		headers={'WWW-Authenticate': 'Bearer'},
	)

	try:
		response = user_supabase_client.auth.get_user(token)
		if not response or not response.user:
			raise credentials_exception
		return {'user_id': response.user.id, 'email': response.user.email}
	except Exception:
		raise credentials_exception


validate_user = Annotated[str, Depends(get_current_user)]


def encrypt_data(data: str):
	nonce = os.urandom(12)
	ciphertext = aesgcm.encrypt(nonce, data.encode(), None)
	return base64.b64encode(nonce + ciphertext).decode()


def decrypt_data(data: str):
	data = base64.b64decode(data)
	nonce, ciphertext = data[:12], data[12:]
	plaintext = aesgcm.decrypt(nonce, ciphertext, None)
	return plaintext.decode()
