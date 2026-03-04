from pydantic import BaseModel, EmailStr, Field
from typing import Optional


class UserCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=255)
    email: EmailStr
    password: str = Field(..., min_length=6)
    grade: int = Field(default=5, ge=5, le=11)
    language: str = Field(default="uz", pattern="^(uz|ru)$")


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: str
    role: str
    grade: int
    language: str

    class Config:
        from_attributes = True


class UserList(BaseModel):
    id: int
    full_name: str
    email: str
    role: str
    grade: int

    class Config:
        from_attributes = True
