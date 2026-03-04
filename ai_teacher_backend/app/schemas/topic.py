from pydantic import BaseModel
from typing import Optional


class TopicCreate(BaseModel):
    subject_id: int
    grade: int
    title: str


class TopicUpdate(BaseModel):
    subject_id: Optional[int] = None
    grade: Optional[int] = None
    title: Optional[str] = None


class TopicResponse(BaseModel):
    id: int
    subject_id: int
    grade: int
    title: str

    class Config:
        from_attributes = True


class SubjectResponse(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True
