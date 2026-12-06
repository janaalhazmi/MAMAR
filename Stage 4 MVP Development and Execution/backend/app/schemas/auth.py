import re
from datetime import datetime
from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, StringConstraints, field_validator, model_validator

# A simple email check: text@text.text without spaces.
EMAIL_PATTERN = re.compile(r"[^@\s]+@[^@\s]+\.[^@\s]+")


def is_passcode(value: str) -> bool:
    # 6 digits from 0 to 9, like 042917.
    return len(value) == 6 and value.isascii() and value.isdigit()


class RegisterRequest(BaseModel):
    # The JSON body of POST /auth/register (Stage 3, section 4.2.3).
    # The example from Stage 3 is shown in /docs.
    model_config = ConfigDict(
        json_schema_extra={
            "examples": [
                {
                    "full_name": "Sara Ahmed",
                    "email": "sara@example.com",
                    "password": "StrongPass123",
                    "phone": "0500000000",
                    "role": "contractor",
                    "provider_id": None,
                }
            ]
        }
    )

    # The maximum lengths are the column sizes of the users table.
    full_name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)]
    # Saved in lowercase without spaces, like the register page does.
    email: Annotated[str, StringConstraints(strip_whitespace=True, to_lower=True, max_length=255)]
    # The register page also asks for at least 6 characters.
    password: Annotated[str, StringConstraints(min_length=6, max_length=128)]
    phone: Annotated[str, StringConstraints(strip_whitespace=True, max_length=20)] | None = None
    # admin is not accepted here, because anyone could open this endpoint and make
    # themselves an admin. The users table still allows admin for accounts the team adds.
    role: Literal["contractor", "provider", "worker"]
    provider_id: int | None = None
    # The 6-digit passcode sent by POST /auth/send-passcode. Required when email verification is on.
    passcode: Annotated[str, StringConstraints(strip_whitespace=True)] | None = None
    # The Cloudflare Turnstile token from the page (needed only when TURNSTILE_SECRET_KEY is set).
    turnstile_token: Annotated[str, StringConstraints(max_length=2048)] | None = None

    @field_validator("email")
    @classmethod
    def check_email(cls, email: str) -> str:
        if not EMAIL_PATTERN.fullmatch(email):
            raise ValueError("value is not a valid email address")
        return email

    @field_validator("passcode")
    @classmethod
    def check_passcode(cls, passcode: str | None) -> str | None:
        if passcode is not None and not is_passcode(passcode):
            raise ValueError("the passcode has 6 digits")
        return passcode

    @model_validator(mode="after")
    def check_provider_id(self):
        # provider_id is required for providers and workers, and NULL for contractors.
        if self.role in ("provider", "worker") and self.provider_id is None:
            raise ValueError("provider_id is required when role is provider or worker")
        if self.role == "contractor" and self.provider_id is not None:
            raise ValueError("provider_id must be null when role is contractor")
        return self


class UserResponse(BaseModel):
    # The user as JSON, without the password (Stage 3, section 4.2.3).
    user_id: int
    full_name: str
    email: str
    phone: str | None
    role: str
    provider_id: int | None
    is_active: bool
    created_at: datetime
    profile_picture: str | None = None


class LoginRequest(BaseModel):
    # The JSON body of POST /auth/login (Stage 3, section 4.2.4).
    model_config = ConfigDict(
        json_schema_extra={"examples": [{"email": "sara@example.com", "password": "StrongPass123"}]}
    )

    # Lowercase without spaces, the same way register saves it.
    email: Annotated[str, StringConstraints(strip_whitespace=True, to_lower=True, max_length=255)]
    password: Annotated[str, StringConstraints(max_length=128)]
    # The Cloudflare Turnstile token from the page (needed only when TURNSTILE_SECRET_KEY is set).
    turnstile_token: Annotated[str, StringConstraints(max_length=2048)] | None = None


class LoginUser(BaseModel):
    # The user part of the login response.
    user_id: int
    full_name: str
    role: str
    provider_id: int | None


class LoginResponse(BaseModel):
    # The login response (Stage 3, section 4.2.4).
    access_token: str
    token_type: str
    user: LoginUser


class SendPasscodeRequest(BaseModel):
    # The JSON body of POST /auth/send-passcode.
    model_config = ConfigDict(json_schema_extra={"examples": [{"email": "sara@example.com"}]})

    # Lowercase without spaces, the same way register saves it.
    email: Annotated[str, StringConstraints(strip_whitespace=True, to_lower=True, max_length=255)]

    @field_validator("email")
    @classmethod
    def check_email(cls, email: str) -> str:
        if not EMAIL_PATTERN.fullmatch(email):
            raise ValueError("value is not a valid email address")
        return email


class MessageResponse(BaseModel):
    # A short success message, for the endpoints that do not return data.
    message: str

class UpdateProfileRequest(BaseModel):
    full_name: Annotated[
        str,
        StringConstraints(strip_whitespace=True, min_length=1, max_length=100)
    ] | None = None

    email: Annotated[
        str,
        StringConstraints(strip_whitespace=True, to_lower=True, max_length=255)
    ] | None = None

    phone: Annotated[
        str,
        StringConstraints(strip_whitespace=True, max_length=20)
    ] | None = None

    @field_validator("email")
    @classmethod
    def check_email(cls, email: str | None) -> str | None:
        if email is not None and not EMAIL_PATTERN.fullmatch(email):
            raise ValueError("value is not a valid email address")
        return email

    @model_validator(mode="after")
    def check_at_least_one_field(self):
        if not self.model_fields_set:
            raise ValueError("Provide at least one field to update")
        if "full_name" in self.model_fields_set and self.full_name is None:
            raise ValueError("full_name cannot be null")
        if "email" in self.model_fields_set and self.email is None:
            raise ValueError("email cannot be null")
        if "phone" in self.model_fields_set and self.phone is None:
            raise ValueError("phone cannot be null")
        return self


class ChangePasswordRequest(BaseModel):
    current_password: Annotated[str, StringConstraints(min_length=1, max_length=128)]
    new_password: Annotated[str, StringConstraints(min_length=6, max_length=128)]


class ForgotPasswordRequest(SendPasscodeRequest):
    # The JSON body of POST /auth/forgot-password: the email of the account that forgot its password.
    pass


class ResetPasswordRequest(BaseModel):
    # The JSON body of POST /auth/reset-password: the passcode from the email and the new password.
    model_config = ConfigDict(
        json_schema_extra={
            "examples": [{"email": "sara@example.com", "passcode": "042917", "new_password": "NewStrongPass123!"}]
        }
    )

    # Lowercase without spaces, the same way register saves it.
    email: Annotated[str, StringConstraints(strip_whitespace=True, to_lower=True, max_length=255)]
    passcode: Annotated[str, StringConstraints(strip_whitespace=True)]
    new_password: Annotated[str, StringConstraints(min_length=6, max_length=128)]
    # The Cloudflare Turnstile token from the page (needed only when TURNSTILE_SECRET_KEY is set).
    turnstile_token: Annotated[str, StringConstraints(max_length=2048)] | None = None

    @field_validator("email")
    @classmethod
    def check_email(cls, email: str) -> str:
        if not EMAIL_PATTERN.fullmatch(email):
            raise ValueError("value is not a valid email address")
        return email

    @field_validator("passcode")
    @classmethod
    def check_passcode(cls, passcode: str) -> str:
        if not is_passcode(passcode):
            raise ValueError("the passcode has 6 digits")
        return passcode
