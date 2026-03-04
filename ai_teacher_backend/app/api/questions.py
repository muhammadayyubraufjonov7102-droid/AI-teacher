from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.core.dependencies import get_db, get_current_user
from app.models.user import User
from app.schemas.question import QuestionCreate, QuestionResponse
from app.services.question_service import ask_question, get_user_history

router = APIRouter(prefix="/questions", tags=["Questions"])


@router.post("/ask", response_model=QuestionResponse)
async def ask(
    body: QuestionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    question = await ask_question(
        db=db,
        user=current_user,
        question_text=body.question_text,
        language=body.language,
    )
    return question


@router.get("/history", response_model=List[QuestionResponse])
def history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_user_history(db, current_user.id)
