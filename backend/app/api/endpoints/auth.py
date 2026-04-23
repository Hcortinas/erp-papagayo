from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from app.core.auth import create_access_token, verify_password, get_password_hash

router = APIRouter(prefix="/auth", tags=["Autenticación"])

# Usuario demo hardcoded — en producción reemplazar con tabla `usuarios` en BD
DEMO_USERS = {
    "admin": {
        "username": "admin",
        "hashed_password": get_password_hash("admin123"),
        "rol": "superusuario",
    }
}


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    username: str
    rol: str


@router.post("/login", response_model=TokenResponse)
def login(data: LoginRequest):
    user = DEMO_USERS.get(data.username)
    if not user or not verify_password(data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales incorrectas",
        )
    token = create_access_token({"sub": user["username"], "rol": user["rol"]})
    return {
        "access_token": token,
        "token_type": "bearer",
        "username": user["username"],
        "rol": user["rol"],
    }
