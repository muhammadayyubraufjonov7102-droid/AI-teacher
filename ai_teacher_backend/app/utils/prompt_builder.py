def build_prompt(question: str, grade: int, language: str = "uz") -> dict:
    """
    Build a grade-aware, language-specific prompt for the AI teacher.
    Returns a dict with 'system' and 'user' keys.
    """
    if language == "ru":
        system_message = (
            f"Ты — учитель математики {grade}-класса школы Узбекистана.\n"
            f"Объясняй только на уровне школьной программы.\n"
            f"Не используй высшую математику.\n"
            f"Пиши простым языком.\n"
            f"Объясняй на примерах.\n"
            f"Если вопрос выходит за рамки программы {grade}-класса, "
            f'ответь: "Эта тема не входит в программу вашего класса".\n'
            f"Язык ответа: русский."
        )
    else:
        system_message = (
            f"Sen O'zbekiston maktabining {grade}-sinf matematika o'qituvchisisan.\n"
            f"Faqat maktab darajasida tushuntir.\n"
            f"Oliy matematika ishlatma.\n"
            f"Oddiy tilda yoz.\n"
            f"Misol bilan tushuntir.\n"
            f"Agar savol sinf dasturidan tashqarida bo'lsa:\n"
            f'"Bu mavzu sizning sinf dasturingizga kirmaydi" deb javob ber.\n'
            f"Til: o'zbek."
        )

    return {
        "system": system_message,
        "user": question,
    }
