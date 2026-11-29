from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import current_user, database_session
from app.core.security import create_access_token, hash_password, verify_password
from app.models import User
from app.schemas import (
    ForgotPasswordInput,
    ForgotPasswordOutput,
    LoginInput,
    LoginOutput,
    RegisterInput,
    UserView,
)

router = APIRouter(prefix="/auth", tags=["authentication"])


@router.post("/login", response_model=LoginOutput)
async def login(body: LoginInput, db: AsyncSession = Depends(database_session)) -> LoginOutput:
    user = await db.scalar(select(User).where(User.email == body.email.lower().strip()))
    if user is None or not verify_password(body.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Email hoặc mật khẩu chưa chính xác.")
    return LoginOutput(
        access_token=create_access_token(user.id, user.role),
        user=UserView.model_validate(user),
    )


@router.post("/register", response_model=LoginOutput, status_code=201)
async def register(body: RegisterInput, db: AsyncSession = Depends(database_session)) -> LoginOutput:
    normalized_email = body.email.lower().strip()
    existing = await db.scalar(select(User).where(User.email == normalized_email))
    if existing is not None:
        raise HTTPException(status_code=409, detail="Email này đã được đăng ký.")

    user = User(
        email=normalized_email,
        full_name=body.full_name.strip(),
        role="student",
        password_hash=hash_password(body.password),
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return LoginOutput(
        access_token=create_access_token(user.id, user.role),
        user=UserView.model_validate(user),
    )


@router.post("/forgot-password", response_model=ForgotPasswordOutput)
async def forgot_password(
    body: ForgotPasswordInput,
    db: AsyncSession = Depends(database_session),
) -> ForgotPasswordOutput:
    normalized_email = body.email.lower().strip()
    await db.scalar(select(User.id).where(User.email == normalized_email))
    return ForgotPasswordOutput(
        message="Nếu email tồn tại trong hệ thống, hướng dẫn đặt lại mật khẩu đã được gửi.",
    )


@router.get("/me", response_model=UserView)
async def me(user: User = Depends(current_user)) -> User:
    return user
