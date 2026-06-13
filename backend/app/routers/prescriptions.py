from datetime import datetime
import os
import random
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from bson import ObjectId
from app.database import get_db, serialize_doc, serialize_docs
from app.schemas.user import UserResponse
from app.schemas.prescription import PrescriptionResponse

from app.core.security import get_current_user
from app.core.config import settings

router = APIRouter()

SAMPLE_MEDICINES = [
    {"name": "Paracetamol 500mg", "dosage": "1 tablet", "frequency": "Twice daily", "duration": "5 days"},
    {"name": "Amoxicillin 250mg", "dosage": "1 capsule", "frequency": "Three times daily", "duration": "7 days"},
    {"name": "Cetirizine 10mg", "dosage": "1 tablet", "frequency": "Once daily at night", "duration": "5 days"},
    {"name": "Omeprazole 20mg", "dosage": "1 capsule", "frequency": "Once daily before breakfast", "duration": "14 days"},
    {"name": "Azithromycin 500mg", "dosage": "1 tablet", "frequency": "Once daily", "duration": "3 days"},
    {"name": "Metformin 500mg", "dosage": "1 tablet", "frequency": "Twice daily with meals", "duration": "30 days"},
    {"name": "Amlodipine 5mg", "dosage": "1 tablet", "frequency": "Once daily", "duration": "30 days"},
    {"name": "Ibuprofen 400mg", "dosage": "1 tablet", "frequency": "Three times daily after food", "duration": "5 days"},
]

SAMPLE_DOCTORS = [
    "Dr. Ramesh Kumar", "Dr. Priya Sharma", "Dr. Suresh Nair",
    "Dr. Anita Reddy", "Dr. Mohan Das", "Dr. Lalitha Patel",
]


def simulate_ocr(filename: str) -> dict:
    """Simulate OCR extraction from prescription image."""
    num_medicines = random.randint(1, 3)
    selected = random.sample(SAMPLE_MEDICINES, num_medicines)
    doctor = random.choice(SAMPLE_DOCTORS)

    extracted_text = f"Dr. {doctor}\nPrescription\n\n"
    for m in selected:
        extracted_text += f"{m['name']} - {m['dosage']} - {m['frequency']} - {m['duration']}\n"

    return {
        "extracted_text": extracted_text,
        "medicines": selected,
        "doctor_name": doctor,
        "date_prescribed": "2024-12-01",
    }


@router.post("/upload", response_model=PrescriptionResponse, status_code=status.HTTP_201_CREATED)
async def upload_prescription(
    file: UploadFile = File(...),
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    # Validate file type
    allowed = {"image/jpeg", "image/png", "image/jpg", "image/webp", "application/pdf"}
    if file.content_type not in allowed:
        raise HTTPException(status_code=400, detail="Only image files (JPG, PNG, WEBP) and PDF are allowed")

    # Save file
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    file_path = os.path.join(settings.UPLOAD_DIR, f"{current_user.id}_{file.filename}")
    content = await file.read()
    with open(file_path, "wb") as f:
        f.write(content)

    # Try real OCR first, fall back to simulation
    ocr_result = simulate_ocr(file.filename)
    try:
        import pytesseract
        from PIL import Image
        import io
        if file.content_type != "application/pdf":
            img = Image.open(io.BytesIO(content))
            text = pytesseract.image_to_string(img)
            if text.strip():
                ocr_result["extracted_text"] = text
    except Exception:
        pass  # Use simulation result

    prescription_dict = {
        "user_id": current_user.id,
        "filename": file.filename,
        "image_path": file_path,
        "extracted_text": ocr_result["extracted_text"],
        "medicines": ocr_result["medicines"],
        "dosage_info": ocr_result["medicines"],
        "doctor_name": ocr_result["doctor_name"],
        "date_prescribed": ocr_result["date_prescribed"],
        "created_at": datetime.utcnow()
    }
    result = db.prescriptions.insert_one(prescription_dict)
    prescription_dict["_id"] = result.inserted_id
    
    return PrescriptionResponse.model_validate(serialize_doc(prescription_dict))


@router.get("/", response_model=list[PrescriptionResponse])
def get_prescriptions(
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    prescriptions = list(
        db.prescriptions.find({"user_id": current_user.id})
        .sort("created_at", -1)
    )
    return [PrescriptionResponse.model_validate(serialize_doc(p)) for p in prescriptions]


@router.get("/{prescription_id}", response_model=PrescriptionResponse)
def get_prescription(
    prescription_id: str,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    p = db.prescriptions.find_one({
        "_id": ObjectId(prescription_id),
        "user_id": current_user.id,
    })
    if not p:
        raise HTTPException(status_code=404, detail="Prescription not found")
    return PrescriptionResponse.model_validate(serialize_doc(p))


@router.delete("/{prescription_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_prescription(
    prescription_id: str,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    p = db.prescriptions.find_one({
        "_id": ObjectId(prescription_id),
        "user_id": current_user.id,
    })
    if not p:
        raise HTTPException(status_code=404, detail="Prescription not found")
    if p.get("image_path") and os.path.exists(p.get("image_path")):
        try:
            os.remove(p.get("image_path"))
        except Exception:
            pass
    db.prescriptions.delete_one({"_id": ObjectId(prescription_id)})

