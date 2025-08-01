from app.core.supabase import supabase_client
from fastapi import HTTPException


async def log_in(email: str, password: str):
    try:
        response = supabase_client.auth.sign_in_with_password(
            {
                "email": email,
                "password": password,
            }
        )
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in log in service: {str(e)}"
        )


async def delete_user(user_id: str):
    try:
        response = supabase_client.auth.admin.delete_user(user_id)
        return response
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Error in delete user service: {str(e)}"
        )
