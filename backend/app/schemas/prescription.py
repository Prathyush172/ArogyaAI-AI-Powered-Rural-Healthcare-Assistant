from pydantic import BaseModel, ConfigDict
from typing import Optional, Any
from datetime import datetime



class PrescriptionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    user_id: str
    filename: Optional[str] = None
    extracted_text: Optional[str] = None
    medicines: Optional[Any] = None
    dosage_info: Optional[Any] = None
    doctor_name: Optional[str] = None
    date_prescribed: Optional[str] = None
    created_at: datetime

