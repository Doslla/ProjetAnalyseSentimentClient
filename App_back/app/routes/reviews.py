from fastapi import APIRouter
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Review
from app.schemas import ReviewCreate
from app.sentiment import analyze_sentiment

router = APIRouter()


@router.post("/api/reviews")
def create_review(review: ReviewCreate):

    db: Session = SessionLocal()

    sentiment, score = analyze_sentiment(review.text)

    new_review = Review(
        text=review.text,
        sentiment=sentiment,
        score=score
    )

    db.add(new_review)
    db.commit()
    db.refresh(new_review)

    return {
        "id": new_review.id,
        "text": new_review.text,
        "sentiment": new_review.sentiment,
        "score": new_review.score
    }


@router.get("/api/reviews")
def get_reviews():

    db: Session = SessionLocal()

    reviews = db.query(Review).all()

    return reviews