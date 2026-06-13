from pydantic import BaseModel, ConfigDict
from typing import Optional, List, Any
from datetime import datetime


class ReminderCreate(BaseModel):
    medicine_name: str
    dosage: Optional[str] = None
    frequency: Optional[str] = None
    reminder_times: Optional[List[str]] = []
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    notes: Optional[str] = None


class ReminderUpdate(BaseModel):
    medicine_name: Optional[str] = None
    dosage: Optional[str] = None
    frequency: Optional[str] = None
    reminder_times: Optional[List[str]] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    notes: Optional[str] = None
    is_active: Optional[bool] = None


class ReminderResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    user_id: str
    medicine_name: str
    dosage: Optional[str] = None
    frequency: Optional[str] = None
    reminder_times: Optional[Any] = None

    start_date: Optional[str] = None
    end_date: Optional[str] = None
    notes: Optional[str] = None
    is_active: bool
    created_at: datetime
