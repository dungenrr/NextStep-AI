
from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session
from groq import APIError

from app.database.connection import get_db
from app.database.models import GeneratedContent
from app.schemas.content import (
    ContentRequest,
    ContentResponse
)
from app.services.ai_service import generate_content


router = APIRouter(
    prefix="/api",
    tags=["Content Generator"]
)


@router.post(
    "/generate",
    response_model=ContentResponse
)
def generate(
    request: ContentRequest,
    db: Session = Depends(get_db)
):

    try:

        result = generate_content(
            topic=request.topic,
            content_type=request.content_type,
            tone=request.tone,
            length=request.length,
            language=request.language
        )

        if not result:
            raise HTTPException(
                status_code=502,
                detail="AI returned an empty response"
            )

        record = GeneratedContent(
            topic=request.topic,
            content_type=request.content_type,
            tone=request.tone,
            length=request.length,
            language=request.language,
            generated_content=result
        )

        db.add(record)
        db.commit()
        db.refresh(record)

        return {
            "id": record.id,
            "topic": record.topic,
            "content_type": record.content_type,
            "generated_content": record.generated_content
        }

    except HTTPException:
        raise

    except APIError:
        db.rollback()
        raise HTTPException(
            status_code=502,
            detail="AI service is temporarily unavailable"
        )

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Something went wrong"
        )


@router.get("/history")
def get_history(db: Session = Depends(get_db)):

    records = (
        db.query(GeneratedContent)
        .order_by(GeneratedContent.created_at.desc())
        .limit(50)
        .all()
    )

    return records


@router.get("/history/{content_id}")
def get_content(
    content_id: int,
    db: Session = Depends(get_db)
):

    record = db.get(
        GeneratedContent,
        content_id
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Content not found"
        )

    return record


@router.delete("/history/{content_id}")
def delete_content(
    content_id: int,
    db: Session = Depends(get_db)
):

    record = db.get(
        GeneratedContent,
        content_id
    )

    if not record:
        raise HTTPException(
            status_code=404,
            detail="Content not found"
        )

    db.delete(record)
    db.commit()

    return {
        "message": "Content deleted successfully"
    }
