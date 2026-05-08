from fastapi import APIRouter
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import User
from app.schemas import UserCreate
from app.auth import hash_password

router = APIRouter()


@router.post("/api/register")
def register(user: UserCreate):

    db: Session = SessionLocal()

    new_user = User(
        username=user.username,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()

    return {
        "message": "Utilisateur créé"
    }