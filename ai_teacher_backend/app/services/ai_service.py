import httpx
from typing import Optional

from app.core.config import settings
from app.utils.prompt_builder import build_prompt


async def get_ai_response(
    question: str, grade: int, language: str = "uz"
) -> str:
    """Call the AI API with a grade-aware prompt, or return a fallback response."""
    prompt = build_prompt(question=question, grade=grade, language=language)

    # If no API key configured, return a mock response for testing
    if not settings.AI_API_KEY:
        return _fallback_response(question, grade, language)

    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(
                settings.AI_API_URL,
                headers={
                    "Authorization": f"Bearer {settings.AI_API_KEY}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": settings.AI_MODEL,
                    "messages": [
                        {"role": "system", "content": prompt["system"]},
                        {"role": "user", "content": prompt["user"]},
                    ],
                    "temperature": 0.7,
                    "max_tokens": 1500,
                },
            )
            response.raise_for_status()
            data = response.json()
            return data["choices"][0]["message"]["content"]
    except Exception as e:
        return _fallback_response(question, grade, language)


def _fallback_response(question: str, grade: int, language: str) -> str:
    """Provide a simulated AI response when no API is configured."""
    if language == "ru":
        return (
            f"📚 **Ответ для ученика {grade}-класса:**\n\n"
            f"Вы спросили: «{question}»\n\n"
            f"Это демонстрационный ответ. Чтобы получить реальные ответы от ИИ, "
            f"настройте AI_API_KEY в файле .env.\n\n"
            f"🔑 Подсказка: Это учебный материал для {grade}-класса."
        )
    return (
        f"📚 **{grade}-sinf o'quvchisi uchun javob:**\n\n"
        f"Siz so'radingiz: «{question}»\n\n"
        f"Bu demo javob. Haqiqiy AI javoblarini olish uchun "
        f".env faylida AI_API_KEY ni sozlang.\n\n"
        f"🔑 Maslahat: Bu {grade}-sinf uchun o'quv materiali."
    )
