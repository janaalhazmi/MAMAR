import uuid
from datetime import datetime, timedelta, timezone

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import delete, func, select

from app.core import limits
from app.db.database import SessionLocal
from app.main import app
from app.models import Activity, EmailPasscode, User
from app.routers import auth

PASSWORD = "StrongPass123"
NEW_PASSWORD = "NewStrongPass456!"


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture
def sent(monkeypatch):
    # Keeps the passcodes here instead of sending real emails.
    passcodes = {}
    monkeypatch.setattr(auth, "send_passcode", lambda to, passcode: passcodes.__setitem__(to, passcode))
    return passcodes


@pytest.fixture
def account(client):
    # A contractor account for every test. Its user, its activity and its passcode are deleted after the test.
    address = f"test-{uuid.uuid4().hex[:12]}@example.com"
    body = {"full_name": "Sara Ahmed", "email": address, "password": PASSWORD, "role": "contractor"}
    assert client.post("/auth/register", json=body).status_code == 201
    yield address
    with SessionLocal() as db:
        user_ids = db.scalars(select(User.user_id).where(func.lower(User.email) == address)).all()
        db.execute(delete(Activity).where(Activity.user_id.in_(user_ids)))
        db.execute(delete(User).where(func.lower(User.email) == address))
        db.execute(delete(EmailPasscode).where(EmailPasscode.email == address))
        db.commit()
    limits.clear_failed_logins(address)


def forgot(client, address):
    return client.post("/auth/forgot-password", json={"email": address})


def reset(client, address, passcode, new_password=NEW_PASSWORD):
    return client.post("/auth/reset-password", json={"email": address, "passcode": passcode, "new_password": new_password})


def login(client, address, password):
    return client.post("/auth/login", json={"email": address, "password": password})


def wrong(passcode):
    return f"{(int(passcode) + 1) % 1_000_000:06d}"


def test_reset_with_the_right_passcode_changes_the_password(client, account, sent):
    response = forgot(client, account)
    assert response.status_code == 200
    assert response.json() == {"message": auth.FORGOT_PASSWORD_MESSAGE}
    assert len(sent[account]) == 6

    response = reset(client, account, sent[account])
    assert response.status_code == 200
    assert response.json() == {"message": "Password reset successfully"}

    assert login(client, account, NEW_PASSWORD).status_code == 200
    assert login(client, account, PASSWORD).status_code == 401


def test_the_passcode_works_only_once(client, account, sent):
    forgot(client, account)
    assert reset(client, account, sent[account]).status_code == 200
    response = reset(client, account, sent[account], "AnotherPass789!")
    assert response.status_code == 400
    assert response.json()["detail"] == "Ask for a passcode first"


def test_unknown_email_gets_the_same_answer_and_no_email(client, sent):
    address = f"nobody-{uuid.uuid4().hex[:12]}@example.com"
    response = forgot(client, address)
    assert response.status_code == 200
    assert response.json() == {"message": auth.FORGOT_PASSWORD_MESSAGE}
    assert address not in sent
    with SessionLocal() as db:
        assert db.get(EmailPasscode, address) is None


def test_a_wrong_passcode_keeps_the_old_password(client, account, sent):
    forgot(client, account)
    response = reset(client, account, wrong(sent[account]))
    assert response.status_code == 400
    assert response.json()["detail"] == "Passcode is wrong"
    assert login(client, account, PASSWORD).status_code == 200


def test_five_wrong_passcodes_need_a_new_passcode(client, account, sent):
    forgot(client, account)
    for _ in range(auth.MAX_ATTEMPTS):
        assert reset(client, account, wrong(sent[account])).status_code == 400
    response = reset(client, account, sent[account])
    assert response.status_code == 429


def test_an_expired_passcode_is_refused(client, account, sent):
    forgot(client, account)
    with SessionLocal() as db:
        row = db.get(EmailPasscode, account)
        row.expires_at = datetime.now(timezone.utc) - timedelta(seconds=1)
        db.commit()
    response = reset(client, account, sent[account])
    assert response.status_code == 400
    assert response.json()["detail"] == "Passcode has expired, ask for a new passcode"


def test_asking_again_within_a_minute_keeps_the_first_passcode(client, account, sent):
    forgot(client, account)
    first = sent[account]
    response = forgot(client, account)
    assert response.status_code == 200
    assert sent[account] == first
    assert reset(client, account, first).status_code == 200


def test_reset_checks_the_new_password_and_passcode_format(client, account, sent):
    forgot(client, account)
    assert reset(client, account, sent[account], "123").status_code == 422
    assert reset(client, account, "12ab56").status_code == 422


def test_email_failure_returns_502(client, account, monkeypatch):
    def broken(to, passcode):
        raise RuntimeError("EmailJS is down")

    monkeypatch.setattr(auth, "send_passcode", broken)
    response = forgot(client, account)
    assert response.status_code == 502


def test_sign_up_passcode_still_refuses_a_registered_email(client, account, sent):
    # Forgot password does not open the sign-up passcode to registered emails.
    response = client.post("/auth/send-passcode", json={"email": account})
    assert response.status_code == 409
