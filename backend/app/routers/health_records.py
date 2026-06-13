from fastapi import APIRouter, Depends, HTTPException, status
from bson import ObjectId
from datetime import datetime
from app.database import get_db, serialize_doc, serialize_docs
from app.schemas.health_record import HealthRecordCreate, HealthRecordUpdate, HealthRecordResponse
from app.schemas.user import UserResponse
from app.core.security import get_current_user

router = APIRouter()


@router.post("/", response_model=HealthRecordResponse, status_code=status.HTTP_201_CREATED)
def create_record(
    data: HealthRecordCreate,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    record_dict = {
        "user_id": current_user.id,
        **data.model_dump(),
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    result = db.health_records.insert_one(record_dict)
    record_dict["_id"] = result.inserted_id
    return HealthRecordResponse.model_validate(serialize_doc(record_dict))


@router.get("/", response_model=list[HealthRecordResponse])
def get_records(
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    records = list(
        db.health_records.find({"user_id": current_user.id})
        .sort("created_at", -1)
    )
    return [HealthRecordResponse.model_validate(serialize_doc(r)) for r in records]


@router.put("/{record_id}", response_model=HealthRecordResponse)
def update_record(
    record_id: str,
    data: HealthRecordUpdate,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    record = db.health_records.find_one({
        "_id": ObjectId(record_id),
        "user_id": current_user.id
    })
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")

    update_fields = data.model_dump(exclude_unset=True)
    update_fields["updated_at"] = datetime.utcnow()

    db.health_records.update_one(
        {"_id": ObjectId(record_id)},
        {"$set": update_fields}
    )

    updated = db.health_records.find_one({"_id": ObjectId(record_id)})
    return HealthRecordResponse.model_validate(serialize_doc(updated))


@router.delete("/{record_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_record(
    record_id: str,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    record = db.health_records.find_one({
        "_id": ObjectId(record_id),
        "user_id": current_user.id
    })
    if not record:
        raise HTTPException(status_code=404, detail="Record not found")

    db.health_records.delete_one({"_id": ObjectId(record_id)})


@router.get("/profile")
def get_profile(
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    records = list(
        db.health_records.find({"user_id": current_user.id})
        .sort("created_at", -1)
    )
    symptom_checks = list(
        db.symptom_checks.find({"user_id": current_user.id})
        .sort("created_at", -1)
        .limit(10)
    )
    return {
        "user": current_user,
        "health_records": [HealthRecordResponse.model_validate(serialize_doc(r)) for r in records],
        "symptom_history": [
            {
                "id": s["id"],
                "symptoms": s["symptoms"],
                "risk_level": s.get("risk_level"),
                "possible_conditions": s.get("possible_conditions"),
                "specialist_recommended": s.get("specialist_recommended"),
                "created_at": s["created_at"].isoformat() if isinstance(s["created_at"], datetime) else s["created_at"],
            }
            for s in serialize_docs(symptom_checks)
        ],
    }


@router.get("/all-patients")
def get_all_patients_data(
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    patients = list(db.users.find({"role": "patient"}))
    result = []
    for p in patients:
        p_id = str(p["_id"])
        latest_check = db.symptom_checks.find_one(
            {"user_id": p_id},
            sort=[("created_at", -1)]
        )
        total_checks = db.symptom_checks.count_documents({"user_id": p_id})
        
        result.append({
            "user": UserResponse.model_validate(serialize_doc(p)),
            "latest_risk_level": latest_check.get("risk_level") if latest_check else None,
            "total_symptom_checks": total_checks,
        })
    return result

