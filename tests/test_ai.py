
from unittest.mock import patch

from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health():

    response = client.get("/health")

    assert response.status_code == 200

    assert response.json()["status"] == "healthy"


def test_invalid_content_request():

    response = client.post(
        "/api/generate",
        json={
            "topic": "AI",
            "content_type": "invalid",
            "tone": "professional",
            "length": "medium",
            "language": "English"
        }
    )

    assert response.status_code == 422


@patch(
    "app.routes.content.generate_content",
    return_value="This is a test blog."
)
def test_generate_content(mock_generate):

    response = client.post(
        "/api/generate",
        json={
            "topic": "Artificial Intelligence",
            "content_type": "blog",
            "tone": "professional",
            "length": "medium",
            "language": "English"
        }
    )

    assert response.status_code == 200

    assert (
        response.json()["generated_content"]
        == "This is a test blog."
    )
