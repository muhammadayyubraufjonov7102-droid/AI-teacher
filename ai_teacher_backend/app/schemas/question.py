from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class QuestionCreate(BaseModel):
    question_text: str
    language: Optional[str] = None  # override user language


class QuestionResponse(BaseModel):
    id: int
    question_text: str
    ai_answer: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
