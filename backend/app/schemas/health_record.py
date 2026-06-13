from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime


class HealthRecordCreate(BaseModel):
    title: str
    description: Optional[str] = None
    medical_history: Optional[str] = None
    allergies: Optional[str] = None
    chronic_conditions: Optional[str] = None


class HealthRecordUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    medical_history: Optional[str] = None
    allergies: Optional[str] = None
    chronic_conditions: Optional[str] = None


class HealthRecordResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    user_id: str

    title: str
    description: Optional[str] = None
    medical_history: Optional[str] = None
    allergies: Optional[str] = None
    chronic_conditions: Optional[str] = None
    created_at: datetime
    updated_at: datetime
