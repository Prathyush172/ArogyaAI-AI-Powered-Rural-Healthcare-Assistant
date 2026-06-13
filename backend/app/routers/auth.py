from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from bson import ObjectId
from app.database import get_db, serialize_doc
from app.schemas.user import UserCreate, UserLogin, UserResponse, Token, UserUpdate
from app.core.security import hash_password, verify_password, create_access_token, get_current_user

router = APIRouter()


@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register(user_data: UserCreate, db = Depends(get_db)):
    # Check email uniqueness
    if db.users.find_one({"email": user_data.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    if db.users.find_one({"username": user_data.username}):
        raise HTTPException(status_code=400, detail="Username already taken")

    user_dict = {
        "email": user_data.email,
        "username": user_data.username,
        "hashed_password": hash_password(user_data.password),
        "full_name": user_data.full_name,
        "age": user_data.age,
        "gender": user_data.gender,
        "blood_group": user_data.blood_group,
        "role": user_data.role or "patient",
        "phone": user_data.phone,
        "address": user_data.address,
        "is_active": True,
        "created_at": datetime.utcnow()
    }
    result = db.users.insert_one(user_dict)
    user_dict["_id"] = result.inserted_id
    serialized = serialize_doc(user_dict)

    token = create_access_token({"sub": serialized["id"]})
    return Token(access_token=token, token_type="bearer", user=UserResponse.model_validate(serialized))


@router.post("/login", response_model=Token)
def login(credentials: UserLogin, db = Depends(get_db)):
    user = db.users.find_one({"email": credentials.email})
    if not user or not verify_password(credentials.password, user.get("hashed_password", "")):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    if not user.get("is_active", True):
        raise HTTPException(status_code=403, detail="Account is deactivated")

    serialized = serialize_doc(user)
    token = create_access_token({"sub": serialized["id"]})
    return Token(access_token=token, token_type="bearer", user=UserResponse.model_validate(serialized))


@router.get("/me", response_model=UserResponse)
def get_me(current_user: UserResponse = Depends(get_current_user)):
    return current_user


@router.put("/me", response_model=UserResponse)
def update_me(
    update_data: UserUpdate,
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    update_fields = update_data.model_dump(exclude_unset=True)
    if update_fields:
        db.users.update_one(
            {"_id": ObjectId(current_user.id)},
            {"$set": update_fields}
        )
    updated_user = db.users.find_one({"_id": ObjectId(current_user.id)})
    return UserResponse.model_validate(serialize_doc(updated_user))


@router.get("/patients", response_model=list[UserResponse])
def get_all_patients(
    current_user: UserResponse = Depends(get_current_user),
    db = Depends(get_db),
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    patients = list(db.users.find({"role": "patient"}))
    return [UserResponse.model_validate(serialize_doc(p)) for p in patients]

