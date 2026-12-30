
from datetime import datetime, timezone
from app.database.connection import Base

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime
)



class GeneratedContent(Base):

    __tablename__ = "generated_contents"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    topic = Column(
        String(500),
        nullable=False
    )

    content_type = Column(
        String(50),
        nullable=False
    )

    tone = Column(
        String(50),
        nullable=False
    )

    length = Column(
        String(20),
        nullable=False
    )

    language = Column(
        String(30),
        nullable=False
    )

    generated_content = Column(
        Text,
        nullable=False
    )

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )
