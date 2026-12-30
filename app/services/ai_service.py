
import os

from groq import Groq
from dotenv import load_dotenv

from app.prompts.templates import (
    SYSTEM_PROMPT,
    build_prompt
)

load_dotenv()


def generate_content(
    topic,
    content_type,
    tone,
    length,
    language
):
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise ValueError("Groq API key is missing")

    model = os.getenv(
        "GROQ_MODEL",
        "openai/gpt-oss-20b"
    )

    client = Groq(api_key=api_key)

    user_prompt = build_prompt(
        topic,
        content_type,
        tone,
        length,
        language
    )

    response = client.chat.completions.create(
        model=model,
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": user_prompt
            }
        ],
        temperature=0.7,
        max_tokens=1000
    )

    return response.choices[0].message.content
