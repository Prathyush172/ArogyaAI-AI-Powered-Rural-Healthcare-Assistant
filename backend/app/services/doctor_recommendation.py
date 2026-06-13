from typing import List, Dict


SPECIALIST_MAP = {
    "Cardiologist": {
        "symptoms": ["chest_pain", "palpitations", "breathlessness", "swelling", "severe_chest_pain"],
        "description": "Heart and cardiovascular system specialist",
        "icon": "heart",
    },
    "Dermatologist": {
        "symptoms": ["rash", "itching", "skin_rash", "skin_lesion", "eczema", "acne"],
        "description": "Skin, hair, and nail specialist",
        "icon": "user",
    },
    "Orthopedic Specialist": {
        "symptoms": ["joint_pain", "back_pain", "muscle_pain", "swelling"],
        "description": "Bone, joint, and muscle specialist",
        "icon": "activity",
    },
    "Neurologist": {
        "symptoms": ["headache", "dizziness", "seizure", "numbness", "vision_problems"],
        "description": "Brain and nervous system specialist",
        "icon": "brain",
    },
    "Gastroenterologist": {
        "symptoms": ["abdominal_pain", "nausea", "vomiting", "diarrhea", "loss_of_appetite"],
        "description": "Digestive system specialist",
        "icon": "clipboard",
    },
    "Pulmonologist": {
        "symptoms": ["cough", "breathlessness", "chest_pain"],
        "description": "Lung and respiratory specialist",
        "icon": "wind",
    },
    "Ophthalmologist": {
        "symptoms": ["eye_pain", "vision_problems"],
        "description": "Eye specialist",
        "icon": "eye",
    },
    "ENT Specialist": {
        "symptoms": ["ear_pain", "sore_throat", "runny_nose"],
        "description": "Ear, Nose, and Throat specialist",
        "icon": "mic",
    },
    "Endocrinologist": {
        "symptoms": ["fatigue", "excessive_thirst", "frequent_urination", "weight_loss"],
        "description": "Hormone and metabolic disorder specialist",
        "icon": "zap",
    },
    "Psychiatrist": {
        "symptoms": ["anxiety", "insomnia"],
        "description": "Mental health specialist",
        "icon": "smile",
    },
    "General Physician": {
        "symptoms": [],
        "description": "General healthcare practitioner",
        "icon": "stethoscope",
    },
}


def recommend_specialist(symptoms: List[str]) -> Dict:
    from app.services.symptom_ai import normalize_symptom
    normalized = [normalize_symptom(s) for s in symptoms]

    scores: Dict[str, int] = {}
    for specialist, data in SPECIALIST_MAP.items():
        score = sum(1 for s in normalized if s in data["symptoms"])
        if score > 0:
            scores[specialist] = score

    if not scores:
        return {
            "name": "General Physician",
            "description": SPECIALIST_MAP["General Physician"]["description"],
            "reason": "General consultation recommended for your symptoms",
            "priority": "Low",
            "icon": "stethoscope",
        }

    best = max(scores, key=scores.get)
    high_priority = ["Cardiologist", "Neurologist", "Pulmonologist"]
    priority = "High" if best in high_priority else "Medium"

    return {
        "name": best,
        "description": SPECIALIST_MAP[best]["description"],
        "reason": "Based on your reported symptoms, this specialist is most appropriate",
        "priority": priority,
        "icon": SPECIALIST_MAP[best]["icon"],
    }
