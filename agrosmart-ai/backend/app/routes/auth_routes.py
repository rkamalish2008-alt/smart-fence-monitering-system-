"""
AgroSmart AI - Authentication Routes
Endpoints for farmer registration, login, profile retrieval, and language preference updates.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime
from backend.app.database.connection import get_db
from backend.app.models.entities import User
from backend.app.schemas.payloads import UserRegister, UserLogin, TokenResponse, UserProfile
from backend.app.services.auth_service import hash_password, verify_password, create_access_token, get_current_user_id

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/register", response_model=TokenResponse)
def register_user(payload: UserRegister, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == payload.email.lower()).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email address already exists. Please log in."
        )

    user = User(
        name=payload.name,
        email=payload.email.lower(),
        password_hash=hash_password(payload.password),
        preferred_language=payload.preferred_language or "en"
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token({"sub": user.id, "email": user.email, "name": user.name})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user_id": user.id,
        "name": user.name,
        "email": user.email,
        "preferred_language": user.preferred_language
    }

@router.post("/login", response_model=TokenResponse)
def login_user(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.lower()).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password. Please verify your credentials."
        )

    token = create_access_token({"sub": user.id, "email": user.email, "name": user.name})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user_id": user.id,
        "name": user.name,
        "email": user.email,
        "preferred_language": user.preferred_language
    }

@router.get("/me", response_model=UserProfile)
def get_profile(current_user_id: str = Depends(get_current_user_id), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == current_user_id).first()
    if not user:
        # Return fallback demo farmer profile
        return {
            "id": "demo-farmer-id",
            "name": "Demo Farmer (தங்கவேல்)",
            "email": "demo.farmer@agrosmart.ai",
            "preferred_language": "ta",
            "created_at": datetime.utcnow()
        }
    return user

@router.put("/language")
def update_language(language: str, current_user_id: str = Depends(get_current_user_id), db: Session = Depends(get_db)):
    lang = "ta" if language.lower() in ["ta", "tamil", "தமிழ்"] else "en"
    user = db.query(User).filter(User.id == current_user_id).first()
    if user:
        user.preferred_language = lang
        db.commit()
    return {"status": "success", "preferred_language": lang}
