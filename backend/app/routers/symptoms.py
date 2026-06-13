from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from app.database import get_db, serialize_doc, serialize_docs
from app.schemas.symptom import SymptomRequest, SymptomAnalysisResult, SymptomCheckResponse
from app.schemas.user import UserResponse
from app.core.security import get_current_user
from app.services.symptom_ai import analyze_symptoms

router = APIRouter()

EMERGENCY_SYMPTOM_LIST = [
    "chest_pain", "breathlessness", "severe_bleeding", "unconsciousness",
    "seizure", "stroke", "difficulty_breathing", "severe_chest_pain",
    "palpitations", "loss_of_consciousness", "heart_attack",
]


@router.post("/analyze", response_model=SymptomAnalysisResult)
def analyze(
    request: SymptomRequest,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    result = analyze_symptoms(
        symptoms=request.symptoms,
        severity=request.severity or "moderate",
        duration_days=request.duration_days or 1,
    )

    # Persist to DB
    check_dict = {
        "user_id": current_user.id,
        "symptoms": request.symptoms,
        "possible_conditions": [c["name"] for c in result["possible_conditions"]],
        "risk_level": result["risk_level"],
        "recommendations": result["recommendations"],
        "specialist_recommended": result["specialist"]["name"],
        "severity": request.severity,
        "duration_days": request.duration_days,
        "additional_symptoms": request.additional_symptoms,
        "created_at": datetime.utcnow()
    }
    db.symptom_checks.insert_one(check_dict)

    return SymptomAnalysisResult(
        possible_conditions=result["possible_conditions"],
        risk_level=result["risk_level"],
        recommendations=result["recommendations"],
        specialist=result["specialist"],
        is_emergency=result["is_emergency"],
        emergency_message=result.get("emergency_message"),
    )


@router.get("/history", response_model=list[SymptomCheckResponse])
def get_history(
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    checks = list(
        db.symptom_checks.find({"user_id": current_user.id})
        .sort("created_at", -1)
        .limit(20)
    )
    return [SymptomCheckResponse.model_validate(serialize_doc(c)) for c in checks]


@router.get("/emergency-symptoms")
def get_emergency_symptoms():
    return {"emergency_symptoms": EMERGENCY_SYMPTOM_LIST}

