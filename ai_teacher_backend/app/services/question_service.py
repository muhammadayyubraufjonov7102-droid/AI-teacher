from sqlalchemy.orm import Session
from typing import List

from app.models.question import Question
from app.models.user import User
from app.services.ai_service import get_ai_response
from app.utils.text_cleaner import clean_text


async def ask_question(
    db: Session, user: User, question_text: str, language: str = None
) -> Question:
    """Process a student question: call AI and save the result."""
    lang = language or user.language
    cleaned = clean_text(question_text)

    ai_answer = await get_ai_response(
        question=cleaned, grade=user.grade, language=lang
    )

    question = Question(
        user_id=user.id,
        question_text=cleaned,
        ai_answer=ai_answer,
    )
    db.add(question)
    db.commit()
    db.refresh(question)
    return question


def get_user_history(db: Session, user_id: int, limit: int = 50) -> List[Question]:
    """Fetch the recent question history for a user."""
    return (
        db.query(Question)
        .filter(Question.user_id == user_id)
        .order_by(Question.created_at.desc())
        .limit(limit)
        .all()
    )
