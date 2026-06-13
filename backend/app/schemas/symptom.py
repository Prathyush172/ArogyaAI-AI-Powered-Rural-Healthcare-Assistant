from pydantic import BaseModel, ConfigDict
from typing import Optional, List, Dict, Any
from datetime import datetime


class SymptomRequest(BaseModel):
    symptoms: List[str]
    severity: Optional[str] = "moderate"
    duration_days: Optional[int] = 1
    additional_symptoms: Optional[str] = None


class ConditionResult(BaseModel):
    name: str
    confidence: float


class SpecialistResult(BaseModel):
    name: str
    description: str
    reason: str
    priority: str
    icon: str


class SymptomAnalysisResult(BaseModel):
    possible_conditions: List[ConditionResult]
    risk_level: str
    recommendations: List[str]
    specialist: SpecialistResult
    is_emergency: bool
    emergency_message: Optional[str] = None


class SymptomCheckResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    user_id: str
    symptoms: Any
    possible_conditions: Optional[Any] = None
    risk_level: Optional[str] = None
    recommendations: Optional[Any] = None
    specialist_recommended: Optional[str] = None
    severity: Optional[str] = None
    duration_days: Optional[int] = None
    created_at: datetime

