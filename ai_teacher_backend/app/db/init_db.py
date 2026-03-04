from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.db.session import SessionLocal
from app.models.user import User
from app.models.subject import Subject


def init_db() -> None:
    """Seed the database with default admin and subjects."""
    db: Session = SessionLocal()
    try:
        # Create default admin if not exists
        admin = db.query(User).filter(User.email == "admin@aiteacher.uz").first()
        if not admin:
            admin = User(
                full_name="Administrator",
                email="admin@aiteacher.uz",
                password_hash=hash_password("admin123"),
                role="admin",
                grade=11,
                language="uz",
            )
            db.add(admin)

        # Seed default subjects
        default_subjects = ["Matematika", "Fizika", "Kimyo", "Biologiya", "Informatika"]
        for name in default_subjects:
            exists = db.query(Subject).filter(Subject.name == name).first()
            if not exists:
                db.add(Subject(name=name))

        db.commit()
    finally:
        db.close()
