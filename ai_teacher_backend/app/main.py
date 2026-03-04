from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.base import Base
from app.db.session import engine
from app.db.init_db import init_db

# Import all models
from app.models import user, subject, topic, question  # noqa: F401

# Routers
from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.questions import router as questions_router
from app.api.admin import router as admin_router

import os

app = FastAPI(
    title="AI Teacher API",
    description="O'zbekiston maktab o'quvchilari uchun AI o'qituvchi",
    version="1.0.0",
)

# CORS
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
Base.metadata.create_all(bind=engine)

# Seed database
init_db()

# Register routers
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(questions_router)
app.include_router(admin_router)


@app.get("/")
def root():
    return {"message": "AI Teacher API ishlayapti! 🎓"}