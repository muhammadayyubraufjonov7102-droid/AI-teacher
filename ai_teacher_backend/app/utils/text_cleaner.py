import re


def clean_text(text: str) -> str:
    """Sanitize user input text."""
    # Remove excessive whitespace
    text = re.sub(r"\s+", " ", text).strip()
    # Remove potential HTML/script tags
    text = re.sub(r"<[^>]+>", "", text)
    # Limit length
    if len(text) > 2000:
        text = text[:2000]
    return text
