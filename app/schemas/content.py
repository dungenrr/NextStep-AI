
from typing import Literal
from pydantic import BaseModel, Field


class ContentRequest(BaseModel):

    topic: str = Field(
        min_length=3,
        max_length=500
    )

    content_type: Literal[
        "blog",
        "caption",
        "social_post",
        "email"
    ]

    tone: Literal[
        "professional",
        "casual",
        "friendly",
        "creative",
        "formal"
    ]

    length: Literal[
        "short",
        "medium",
        "long"
    ]

    language: Literal[
        "English",
        "Hindi",
        "Hinglish"
    ] = "English"


class ContentResponse(BaseModel):

    id: int
    topic: str
    content_type: str
    generated_content: str
