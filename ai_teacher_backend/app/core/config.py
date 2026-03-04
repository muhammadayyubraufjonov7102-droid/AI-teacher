from pydantic_settings import BaseSettings
from dotenv import load_dotenv

load_dotenv()


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/ai_teacher"
    SECRET_KEY: str = "super-secret-key-change-me-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440
    AI_API_URL: str = "https://api.openai.com/v1/chat/completions"
    AI_API_KEY: str = ""
    AI_MODEL: str = "gpt-3.5-turbo"

    class Config:
        env_file = ".env"


settings = Settings()
