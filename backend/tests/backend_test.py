"""Backend API tests for ClipMat landing page.

Covers:
- Root health check
- Newsletter signup CRUD-like flow (POST, duplicate 409, invalid 422, GET list)
- Demo request flow (POST minimal + full, GET list)
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://shoppable-videos-1.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_root_returns_clipmat_message(self, api_client):
        r = api_client.get(f"{API}/")
        assert r.status_code == 200, r.text
        data = r.json()
        assert "message" in data
        assert "ClipMat" in data["message"]


# ---------- Newsletter ----------
class TestNewsletter:
    def test_subscribe_and_persist(self, api_client):
        email = f"test_{uuid.uuid4().hex[:10]}@example.com"
        r = api_client.post(f"{API}/newsletter", json={"email": email})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["email"] == email.lower()
        assert "id" in data and isinstance(data["id"], str)
        assert "created_at" in data

        # Verify persisted via GET list
        r2 = api_client.get(f"{API}/newsletter")
        assert r2.status_code == 200
        emails = [e["email"] for e in r2.json()]
        assert email.lower() in emails

    def test_duplicate_returns_409(self, api_client):
        email = f"test_dup_{uuid.uuid4().hex[:10]}@example.com"
        r1 = api_client.post(f"{API}/newsletter", json={"email": email})
        assert r1.status_code == 200
        r2 = api_client.post(f"{API}/newsletter", json={"email": email})
        assert r2.status_code == 409, r2.text

    def test_invalid_email_returns_422(self, api_client):
        r = api_client.post(f"{API}/newsletter", json={"email": "not-an-email"})
        assert r.status_code == 422, r.text

    def test_get_newsletter_list(self, api_client):
        r = api_client.get(f"{API}/newsletter")
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# ---------- Demo ----------
class TestDemo:
    def test_create_demo_minimal(self, api_client):
        payload = {
            "name": "TEST_Minimal User",
            "email": f"test_demo_{uuid.uuid4().hex[:10]}@example.com",
        }
        r = api_client.post(f"{API}/demo", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data.get("company") is None
        assert "id" in data
        assert "created_at" in data

    def test_create_demo_full(self, api_client):
        payload = {
            "name": "TEST_Full User",
            "email": f"test_demo_full_{uuid.uuid4().hex[:10]}@example.com",
            "company": "TEST Co",
            "team_size": "10-50",
            "message": "Looking forward to a demo",
        }
        r = api_client.post(f"{API}/demo", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["company"] == "TEST Co"
        assert data["team_size"] == "10-50"
        assert data["message"] == payload["message"]

        # Verify via GET
        r2 = api_client.get(f"{API}/demo")
        assert r2.status_code == 200
        assert any(d["email"] == payload["email"] for d in r2.json())

    def test_demo_missing_required_fields(self, api_client):
        r = api_client.post(f"{API}/demo", json={"name": "Only Name"})
        assert r.status_code == 422

    def test_demo_invalid_email(self, api_client):
        r = api_client.post(f"{API}/demo", json={"name": "X", "email": "bad"})
        assert r.status_code == 422

    def test_get_demo_list(self, api_client):
        r = api_client.get(f"{API}/demo")
        assert r.status_code == 200
        assert isinstance(r.json(), list)
