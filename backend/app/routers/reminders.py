from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from bson import ObjectId
from app.database import get_db, serialize_doc, serialize_docs
from app.schemas.user import UserResponse
from app.schemas.reminder import ReminderCreate, ReminderUpdate, ReminderResponse
from app.core.security import get_current_user

router = APIRouter()


@router.post("/", response_model=ReminderResponse, status_code=status.HTTP_201_CREATED)
def create_reminder(
    data: ReminderCreate,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    reminder_dict = {
        "user_id": current_user.id,
        "medicine_name": data.medicine_name,
        "dosage": data.dosage,
        "frequency": data.frequency,
        "reminder_times": data.reminder_times or [],
        "start_date": data.start_date,
        "end_date": data.end_date,
        "notes": data.notes,
        "is_active": True,
        "created_at": datetime.utcnow()
    }
    result = db.medicine_reminders.insert_one(reminder_dict)
    reminder_dict["_id"] = result.inserted_id
    return ReminderResponse.model_validate(serialize_doc(reminder_dict))


@router.get("/", response_model=list[ReminderResponse])
def get_reminders(
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    reminders = list(
        db.medicine_reminders.find({"user_id": current_user.id})
        .sort("created_at", -1)
    )
    return [ReminderResponse.model_validate(serialize_doc(r)) for r in reminders]


@router.put("/{reminder_id}", response_model=ReminderResponse)
def update_reminder(
    reminder_id: str,
    data: ReminderUpdate,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    reminder = db.medicine_reminders.find_one({
        "_id": ObjectId(reminder_id),
        "user_id": current_user.id,
    })
    if not reminder:
        raise HTTPException(status_code=404, detail="Reminder not found")

    update_dict = data.model_dump(exclude_unset=True)
    if update_dict:
        db.medicine_reminders.update_one(
            {"_id": ObjectId(reminder_id)},
            {"$set": update_dict}
        )

    updated = db.medicine_reminders.find_one({"_id": ObjectId(reminder_id)})
    return ReminderResponse.model_validate(serialize_doc(updated))


@router.delete("/{reminder_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_reminder(
    reminder_id: str,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    reminder = db.medicine_reminders.find_one({
        "_id": ObjectId(reminder_id),
        "user_id": current_user.id,
    })
    if not reminder:
        raise HTTPException(status_code=404, detail="Reminder not found")

    db.medicine_reminders.delete_one({"_id": ObjectId(reminder_id)})


@router.patch("/{reminder_id}/toggle", response_model=ReminderResponse)
def toggle_reminder(
    reminder_id: str,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    reminder = db.medicine_reminders.find_one({
        "_id": ObjectId(reminder_id),
        "user_id": current_user.id,
    })
    if not reminder:
        raise HTTPException(status_code=404, detail="Reminder not found")

    new_active = not reminder.get("is_active", True)
    db.medicine_reminders.update_one(
        {"_id": ObjectId(reminder_id)},
        {"$set": {"is_active": new_active}}
    )

    updated = db.medicine_reminders.find_one({"_id": ObjectId(reminder_id)})
    return ReminderResponse.model_validate(serialize_doc(updated))


@router.get("/today")
def get_today_reminders(
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    reminders = list(
        db.medicine_reminders.find({
            "user_id": current_user.id,
            "is_active": True,
        })
    )
    result = []
    for r in reminders:
        serialized = serialize_doc(r)
        result.append({
            "id": serialized["id"],
            "medicine_name": serialized["medicine_name"],
            "dosage": serialized.get("dosage"),
            "reminder_times": serialized.get("reminder_times") or [],
            "is_active": serialized.get("is_active", True),
        })
    return result

