from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.dependencies import get_db, require_admin
from app.models.user import User
from app.models.topic import Topic
from app.models.subject import Subject
from app.schemas.user import UserList
from app.schemas.topic import TopicCreate, TopicUpdate, TopicResponse, SubjectResponse

router = APIRouter(prefix="/admin", tags=["Admin"])


# ── Subjects ────────────────────────────────────────────────
@router.get("/subjects", response_model=List[SubjectResponse])
def list_subjects(
    db: Session = Depends(get_db),
    _admin: User = Depends(require_admin),
):
    return db.query(Subject).all()


# ── Topics CRUD ─────────────────────────────────────────────
@router.get("/topics", response_model=List[TopicResponse])
def list_topics(
    grade: Optional[int] = Query(None, ge=5, le=11),
    subject_id: Optional[int] = None,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_admin),
):
    q = db.query(Topic)
    if grade is not None:
        q = q.filter(Topic.grade == grade)
    if subject_id is not None:
        q = q.filter(Topic.subject_id == subject_id)
    return q.all()


@router.post("/topics", response_model=TopicResponse, status_code=201)
def create_topic(
    body: TopicCreate,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_admin),
):
    topic = Topic(**body.model_dump())
    db.add(topic)
    db.commit()
    db.refresh(topic)
    return topic


@router.put("/topics/{topic_id}", response_model=TopicResponse)
def update_topic(
    topic_id: int,
    body: TopicUpdate,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_admin),
):
    topic = db.query(Topic).filter(Topic.id == topic_id).first()
    if not topic:
        raise HTTPException(status_code=404, detail="Mavzu topilmadi")
    for field, value in body.model_dump(exclude_unset=True).items():
        setattr(topic, field, value)
    db.commit()
    db.refresh(topic)
    return topic


@router.delete("/topics/{topic_id}", status_code=204)
def delete_topic(
    topic_id: int,
    db: Session = Depends(get_db),
    _admin: User = Depends(require_admin),
):
    topic = db.query(Topic).filter(Topic.id == topic_id).first()
    if not topic:
        raise HTTPException(status_code=404, detail="Mavzu topilmadi")
    db.delete(topic)
    db.commit()


# ── Users ───────────────────────────────────────────────────
@router.get("/users", response_model=List[UserList])
def list_users(
    grade: Optional[int] = Query(None, ge=5, le=11),
    db: Session = Depends(get_db),
):
    q = db.query(User)
    if grade is not None:
        q = q.filter(User.grade == grade)
    return q.all()
