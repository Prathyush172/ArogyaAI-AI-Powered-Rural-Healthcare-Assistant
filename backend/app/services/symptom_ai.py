from typing import List, Dict
from collections import defaultdict


# ─── Symptom → Conditions Mapping ─────────────────────────────────────────────
SYMPTOM_CONDITIONS: Dict[str, List[Dict]] = {
    "fever": [
        {"name": "Viral Fever", "confidence": 0.85},
        {"name": "Influenza", "confidence": 0.75},
        {"name": "Malaria", "confidence": 0.60},
        {"name": "Typhoid", "confidence": 0.55},
        {"name": "Dengue Fever", "confidence": 0.50},
    ],
    "cough": [
        {"name": "Common Cold", "confidence": 0.85},
        {"name": "Bronchitis", "confidence": 0.70},
        {"name": "Pneumonia", "confidence": 0.55},
        {"name": "Asthma", "confidence": 0.45},
        {"name": "Tuberculosis", "confidence": 0.30},
    ],
    "chest_pain": [
        {"name": "Angina", "confidence": 0.70},
        {"name": "Heart Attack", "confidence": 0.65},
        {"name": "Pleuritis", "confidence": 0.50},
        {"name": "Acid Reflux (GERD)", "confidence": 0.60},
        {"name": "Costochondritis", "confidence": 0.40},
    ],
    "headache": [
        {"name": "Migraine", "confidence": 0.80},
        {"name": "Tension Headache", "confidence": 0.85},
        {"name": "Hypertension", "confidence": 0.55},
        {"name": "Dehydration", "confidence": 0.65},
        {"name": "Sinusitis", "confidence": 0.50},
    ],
    "breathlessness": [
        {"name": "Asthma", "confidence": 0.80},
        {"name": "Pneumonia", "confidence": 0.65},
        {"name": "Heart Failure", "confidence": 0.55},
        {"name": "Anxiety/Panic Attack", "confidence": 0.60},
        {"name": "Anemia", "confidence": 0.50},
    ],
    "nausea": [
        {"name": "Gastroenteritis", "confidence": 0.80},
        {"name": "Food Poisoning", "confidence": 0.75},
        {"name": "Migraine", "confidence": 0.55},
        {"name": "Vertigo", "confidence": 0.50},
    ],
    "vomiting": [
        {"name": "Gastroenteritis", "confidence": 0.85},
        {"name": "Food Poisoning", "confidence": 0.80},
        {"name": "Appendicitis", "confidence": 0.40},
    ],
    "diarrhea": [
        {"name": "Gastroenteritis", "confidence": 0.85},
        {"name": "Food Poisoning", "confidence": 0.80},
        {"name": "Irritable Bowel Syndrome", "confidence": 0.55},
        {"name": "Cholera", "confidence": 0.35},
    ],
    "rash": [
        {"name": "Allergic Reaction", "confidence": 0.80},
        {"name": "Chickenpox", "confidence": 0.65},
        {"name": "Eczema", "confidence": 0.70},
        {"name": "Measles", "confidence": 0.55},
        {"name": "Dengue Fever", "confidence": 0.50},
    ],
    "itching": [
        {"name": "Allergic Reaction", "confidence": 0.80},
        {"name": "Eczema", "confidence": 0.75},
        {"name": "Psoriasis", "confidence": 0.55},
        {"name": "Scabies", "confidence": 0.45},
    ],
    "joint_pain": [
        {"name": "Arthritis", "confidence": 0.80},
        {"name": "Gout", "confidence": 0.65},
        {"name": "Lupus", "confidence": 0.40},
        {"name": "Chikungunya", "confidence": 0.60},
        {"name": "Viral Fever", "confidence": 0.55},
    ],
    "back_pain": [
        {"name": "Muscle Strain", "confidence": 0.85},
        {"name": "Disc Herniation", "confidence": 0.60},
        {"name": "Kidney Stone", "confidence": 0.45},
        {"name": "Sciatica", "confidence": 0.55},
    ],
    "abdominal_pain": [
        {"name": "Appendicitis", "confidence": 0.55},
        {"name": "Gastritis", "confidence": 0.75},
        {"name": "Irritable Bowel Syndrome", "confidence": 0.65},
        {"name": "Kidney Stone", "confidence": 0.45},
        {"name": "Peptic Ulcer", "confidence": 0.60},
    ],
    "fatigue": [
        {"name": "Anemia", "confidence": 0.75},
        {"name": "Thyroid Disorder", "confidence": 0.65},
        {"name": "Diabetes", "confidence": 0.60},
        {"name": "Depression", "confidence": 0.55},
        {"name": "Chronic Fatigue Syndrome", "confidence": 0.50},
    ],
    "dizziness": [
        {"name": "Vertigo", "confidence": 0.80},
        {"name": "Hypertension", "confidence": 0.65},
        {"name": "Anemia", "confidence": 0.60},
        {"name": "Inner Ear Infection", "confidence": 0.55},
    ],
    "sore_throat": [
        {"name": "Tonsillitis", "confidence": 0.80},
        {"name": "Strep Throat", "confidence": 0.75},
        {"name": "Common Cold", "confidence": 0.85},
        {"name": "Pharyngitis", "confidence": 0.70},
    ],
    "runny_nose": [
        {"name": "Common Cold", "confidence": 0.90},
        {"name": "Allergic Rhinitis", "confidence": 0.80},
        {"name": "Sinusitis", "confidence": 0.65},
    ],
    "eye_pain": [
        {"name": "Conjunctivitis", "confidence": 0.80},
        {"name": "Glaucoma", "confidence": 0.50},
        {"name": "Dry Eye Syndrome", "confidence": 0.70},
        {"name": "Eye Strain", "confidence": 0.75},
    ],
    "ear_pain": [
        {"name": "Otitis Media (Ear Infection)", "confidence": 0.85},
        {"name": "Earwax Buildup", "confidence": 0.70},
        {"name": "Swimmer's Ear", "confidence": 0.60},
    ],
    "swelling": [
        {"name": "Edema", "confidence": 0.75},
        {"name": "Allergic Reaction", "confidence": 0.70},
        {"name": "Heart Failure", "confidence": 0.45},
        {"name": "Kidney Disease", "confidence": 0.40},
    ],
    "excessive_thirst": [
        {"name": "Diabetes Mellitus", "confidence": 0.85},
        {"name": "Dehydration", "confidence": 0.75},
        {"name": "Diabetes Insipidus", "confidence": 0.40},
    ],
    "frequent_urination": [
        {"name": "Diabetes Mellitus", "confidence": 0.80},
        {"name": "Urinary Tract Infection", "confidence": 0.85},
        {"name": "Prostate Problems", "confidence": 0.50},
    ],
    "vision_problems": [
        {"name": "Refractive Error", "confidence": 0.85},
        {"name": "Cataracts", "confidence": 0.60},
        {"name": "Glaucoma", "confidence": 0.55},
        {"name": "Diabetic Retinopathy", "confidence": 0.45},
    ],
    "palpitations": [
        {"name": "Arrhythmia", "confidence": 0.75},
        {"name": "Anxiety", "confidence": 0.70},
        {"name": "Hyperthyroidism", "confidence": 0.60},
        {"name": "Anemia", "confidence": 0.50},
    ],
    "loss_of_appetite": [
        {"name": "Gastritis", "confidence": 0.70},
        {"name": "Hepatitis", "confidence": 0.55},
        {"name": "Depression", "confidence": 0.60},
        {"name": "Typhoid", "confidence": 0.65},
    ],
    "numbness": [
        {"name": "Peripheral Neuropathy", "confidence": 0.75},
        {"name": "Stroke", "confidence": 0.55},
        {"name": "Diabetes", "confidence": 0.65},
        {"name": "Carpal Tunnel Syndrome", "confidence": 0.60},
    ],
    "insomnia": [
        {"name": "Anxiety Disorder", "confidence": 0.75},
        {"name": "Depression", "confidence": 0.65},
        {"name": "Sleep Apnea", "confidence": 0.55},
        {"name": "Hyperthyroidism", "confidence": 0.45},
    ],
    "anxiety": [
        {"name": "Generalized Anxiety Disorder", "confidence": 0.85},
        {"name": "Panic Disorder", "confidence": 0.65},
        {"name": "Hyperthyroidism", "confidence": 0.45},
    ],
    "weight_loss": [
        {"name": "Diabetes", "confidence": 0.65},
        {"name": "Hyperthyroidism", "confidence": 0.70},
        {"name": "Tuberculosis", "confidence": 0.55},
        {"name": "Cancer (various)", "confidence": 0.40},
    ],
    "weakness": [
        {"name": "Anemia", "confidence": 0.75},
        {"name": "Viral Fever", "confidence": 0.70},
        {"name": "Diabetes", "confidence": 0.55},
        {"name": "Hypothyroidism", "confidence": 0.50},
    ],
}

# ─── Emergency Symptom Set ─────────────────────────────────────────────────────
EMERGENCY_SYMPTOMS = {
    "chest_pain", "breathlessness", "severe_bleeding",
    "unconsciousness", "seizure", "stroke",
    "difficulty_breathing", "severe_chest_pain", "palpitations",
    "loss_of_consciousness", "heart_attack",
}

# ─── Recommendations by Risk Level ────────────────────────────────────────────
RECOMMENDATIONS = {
    "Low": [
        "Rest and stay well hydrated",
        "Monitor your symptoms over the next 2-3 days",
        "Take over-the-counter medications if needed",
        "Maintain a balanced diet and adequate sleep",
        "Consult a doctor if symptoms persist beyond 3 days",
    ],
    "Moderate": [
        "Schedule a clinic visit within 1-2 days",
        "Rest and avoid strenuous physical activity",
        "Stay well hydrated — drink at least 2-3 litres of water daily",
        "Monitor temperature and symptoms every few hours",
        "Take medications as prescribed if available",
        "Avoid self-medication beyond basic OTC drugs",
    ],
    "High": [
        "Visit a healthcare center TODAY — do not delay",
        "Avoid all strenuous activity",
        "Have a family member or friend accompany you",
        "Keep a log of all symptoms and their progression",
        "Do not skip prescribed medications",
    ],
    "Critical": [
        "⚠️ SEEK IMMEDIATE EMERGENCY CARE — Call 108 NOW",
        "Do not attempt to drive yourself to the hospital",
        "Stay calm and avoid any physical exertion",
        "Inform family members or bystanders immediately",
        "If available, take prescribed emergency medication",
    ],
}


# ─── Helpers ──────────────────────────────────────────────────────────────────
def normalize_symptom(symptom: str) -> str:
    return symptom.lower().strip().replace(" ", "_").replace("-", "_")


def determine_risk_level(symptoms: List[str], severity: str = "moderate", duration_days: int = 1) -> str:
    normalized = [normalize_symptom(s) for s in symptoms]

    for s in normalized:
        if s in EMERGENCY_SYMPTOMS:
            return "Critical"

    serious = {"fever", "chest_pain", "breathlessness", "dizziness", "abdominal_pain", "palpitations", "numbness"}
    serious_count = sum(1 for s in normalized if s in serious)

    risk = "Low"
    if serious_count >= 3:
        risk = "High"
    elif serious_count >= 1 or len(symptoms) >= 4:
        risk = "Moderate"

    # Adjust for severity / duration
    if severity == "severe" and risk == "Moderate":
        risk = "High"
    if severity == "severe" and risk == "Low":
        risk = "Moderate"
    if duration_days > 7 and risk == "Low":
        risk = "Moderate"
    if duration_days > 14 and risk == "Moderate":
        risk = "High"

    return risk


def get_possible_conditions(symptoms: List[str]) -> List[Dict]:
    condition_scores: Dict[str, float] = defaultdict(float)
    condition_count: Dict[str, int] = defaultdict(int)

    for symptom in symptoms:
        key = normalize_symptom(symptom)
        if key in SYMPTOM_CONDITIONS:
            for cond in SYMPTOM_CONDITIONS[key]:
                condition_scores[cond["name"]] += cond["confidence"]
                condition_count[cond["name"]] += 1

    results = []
    for name, score in condition_scores.items():
        avg = round(score / max(condition_count[name], 1), 2)
        results.append({"name": name, "confidence": avg})

    results.sort(key=lambda x: x["confidence"], reverse=True)
    return results[:5]


def analyze_symptoms(symptoms: List[str], severity: str = "moderate", duration_days: int = 1) -> Dict:
    risk_level = determine_risk_level(symptoms, severity, duration_days)
    possible_conditions = get_possible_conditions(symptoms)
    recommendations = RECOMMENDATIONS.get(risk_level, RECOMMENDATIONS["Low"])
    is_emergency = risk_level == "Critical"

    from app.services.doctor_recommendation import recommend_specialist
    specialist = recommend_specialist(symptoms)

    return {
        "possible_conditions": possible_conditions,
        "risk_level": risk_level,
        "recommendations": recommendations,
        "specialist": specialist,
        "is_emergency": is_emergency,
        "emergency_message": (
            "CRITICAL: Seek immediate emergency medical care! Call 108 now."
            if is_emergency else None
        ),
    }
