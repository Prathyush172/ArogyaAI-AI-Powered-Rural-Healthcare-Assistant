from typing import List

KNOWLEDGE_BASE = [
    {
        "keywords": ["dengue", "dengue fever"],
        "response": """🦟 **Dengue Fever** is a mosquito-borne viral infection.

**Symptoms:**
• High fever (104°F/40°C)
• Severe headache and pain behind eyes
• Joint and muscle pain
• Nausea, vomiting
• Skin rash (appears 3-4 days after fever)

**Management:**
• Stay hydrated — drink ORS, coconut water, juices
• Take paracetamol for fever (avoid aspirin/ibuprofen)
• Rest completely
• Monitor platelet count regularly
• Seek immediate care if severe abdominal pain or bleeding occurs

⚕️ *Consult a doctor immediately if dengue is suspected.*""",
    },
    {
        "keywords": ["malaria"],
        "response": """🦟 **Malaria** is caused by Plasmodium parasites spread by mosquito bites.

**Symptoms:**
• Cyclical high fever with chills and sweating
• Headache and muscle aches
• Fatigue, nausea, vomiting

**Prevention:**
• Use mosquito nets and repellents
• Eliminate standing water near home
• Wear protective clothing at dusk/dawn

**Treatment:** Requires prescription anti-malarial drugs. Seek medical care immediately.

⚕️ *Do not delay treatment — malaria can be fatal if untreated.*""",
    },
    {
        "keywords": ["fever", "high temperature", "temperature"],
        "response": """🌡️ **Managing Fever:**

**Home Care:**
• Stay hydrated — water, ORS, coconut water, herbal teas
• Rest adequately
• Lukewarm sponge bath to reduce temperature
• Wear light, breathable clothing

**Medication:**
• Take paracetamol (Crocin/Dolo) if temperature > 38.5°C (101.3°F)
• Follow dosage instructions carefully

🚨 **Seek emergency care if:**
• Temperature > 103°F that doesn't respond to medication
• Fever in infants under 3 months
• Fever with stiff neck, rash, or difficulty breathing

⚕️ *Consult a doctor if fever persists more than 3 days.*""",
    },
    {
        "keywords": ["diabetes", "blood sugar", "diabetic"],
        "response": """💉 **Diabetes Management:**

**Lifestyle Changes:**
• Low-glycemic diet (reduce sugars, refined carbs)
• Exercise 30 minutes daily (walking, yoga)
• Monitor blood glucose regularly
• Maintain healthy weight
• Avoid smoking and limit alcohol

**Warning Signs (High Blood Sugar):**
• Excessive thirst and urination, fatigue, blurred vision

**Warning Signs (Low Blood Sugar):**
• Shakiness, sweating, confusion — have glucose tablets ready

💊 *Take medications as prescribed. Never skip doses.*
⚕️ *Regular HbA1c tests every 3 months are recommended.*""",
    },
    {
        "keywords": ["blood pressure", "hypertension", "high bp", "bp high"],
        "response": """❤️ **High Blood Pressure (Hypertension):**

**Lifestyle Changes:**
• Reduce salt intake (< 5g/day)
• Regular aerobic exercise
• Maintain healthy weight
• Reduce alcohol, quit smoking
• DASH diet — fruits, vegetables, low-fat dairy

**Normal BP:** < 120/80 mmHg | **High:** > 140/90 mmHg

🚨 **Emergency if BP > 180/120:** Seek immediate care!

⚕️ *Take medications as prescribed. Do not stop without consulting a doctor.*""",
    },
    {
        "keywords": ["when should i see", "when to visit", "when to go to doctor", "when doctor", "visit doctor"],
        "response": """🏥 **When to See a Doctor:**

🚨 **EMERGENCY (Call 108 immediately):**
• Chest pain or pressure
• Difficulty breathing
• Sudden severe headache
• Signs of stroke (face drooping, arm weakness, speech difficulty)
• Severe bleeding, loss of consciousness

⚠️ **Urgent (Within 24 hours):**
• High fever (>103°F) not responding to medication
• Severe abdominal pain
• Symptoms rapidly worsening
• Dehydration

📋 **Schedule appointment (Within a week):**
• Persistent fever > 3 days
• Worsening cough > 2 weeks
• Unexplained weight loss
• Chronic fatigue

⚕️ *When in doubt, it's always safer to consult a doctor.*""",
    },
    {
        "keywords": ["first aid", "burn", "burns"],
        "response": """🔥 **First Aid for Burns:**

**Immediate Steps:**
1. Cool with cool (not cold/icy) running water for 10-20 minutes
2. Remove jewelry/clothing near burn (if not stuck)
3. Cover loosely with sterile bandage or clean cloth
4. Take pain reliever if needed

**DO NOT:**
❌ Apply ice, butter, toothpaste, or home remedies
❌ Break blisters
❌ Use fluffy cotton wool

🚨 **Seek emergency care for:**
• Burns larger than palm size
• Burns on face, hands, feet, or genitals
• Chemical or electrical burns

⚕️ *All serious burns require professional medical treatment.*""",
    },
    {
        "keywords": ["cold", "common cold", "stuffy nose", "blocked nose"],
        "response": """🤧 **Common Cold — Home Care:**

**Remedies:**
• Rest and get plenty of sleep
• Stay hydrated (warm water, herbal teas, soups)
• Honey + ginger + lemon tea for sore throat
• Steam inhalation to relieve congestion
• Saline nasal drops/spray
• Gargle with warm salt water

**Recovery:** Usually 7-10 days

⚕️ *See a doctor if symptoms worsen after 10 days or you develop high fever.*""",
    },
    {
        "keywords": ["headache", "head pain", "migraine"],
        "response": """🤕 **Managing Headache / Migraine:**

**Immediate Relief:**
• Rest in a quiet, dark room
• Apply cold or warm compress to forehead
• Stay hydrated
• Massage temples and neck gently
• OTC pain reliever (paracetamol/ibuprofen)

**Migraine Triggers:**
• Bright lights, loud sounds, stress
• Irregular sleep, skipping meals, dehydration
• Certain foods (chocolate, aged cheese, alcohol)

🚨 **Emergency if:**
• Sudden severe 'thunderclap' headache
• With fever, stiff neck, or rash
• After head injury
• With vision/speech problems

⚕️ *Frequent headaches should be evaluated by a neurologist.*""",
    },
    {
        "keywords": ["covid", "coronavirus", "covid-19"],
        "response": """😷 **COVID-19 Information:**

**Common Symptoms:**
• Fever, cough, fatigue
• Loss of taste or smell
• Sore throat, body aches, shortness of breath

**Home Isolation:**
• Isolate for 5-7 days from symptom onset
• Wear mask around others
• Monitor oxygen levels (SpO2 should be > 95%)
• Stay hydrated, rest, take paracetamol for fever

🚨 **Emergency Signs:**
• SpO2 < 94% or difficulty breathing
• Persistent chest pain or confusion

⚕️ *Follow local health guidelines and consult a doctor for severe symptoms.*""",
    },
    {
        "keywords": ["tuberculosis", "tb"],
        "response": """🫁 **Tuberculosis (TB):**

**Symptoms:**
• Persistent cough > 2 weeks
• Blood in sputum, night sweats
• Unexplained weight loss, low-grade fever

**Treatment:** TB is curable! Requires 6-9 months of antibiotics.
• DOTS (Directly Observed Treatment) available **free** at government centers
• Complete the full course — stopping early causes drug resistance

⚕️ *Free TB diagnosis and treatment at government health centers under the National TB Programme.*""",
    },
    {
        "keywords": ["anxiety", "stress", "panic"],
        "response": """🧠 **Managing Anxiety & Stress:**

**Immediate Techniques:**
• Deep breathing: 4-7-8 (inhale 4s, hold 7s, exhale 8s)
• 5-4-3-2-1 grounding technique
• Progressive muscle relaxation
• Splash cold water on your face

**Long-term Strategies:**
• Regular exercise and yoga
• Maintain a sleep schedule
• Limit caffeine and alcohol
• Mindfulness/meditation practice
• Connect with supportive people

📞 *iCall Helpline: 9152987821*
⚕️ *A psychiatrist or therapist can provide effective treatments.*""",
    },
    {
        "keywords": ["diet", "nutrition", "healthy eating", "food"],
        "response": """🥗 **Balanced Diet for Good Health:**

**Daily Intake:**
• Whole grains: rice, wheat, millet, oats
• Vegetables: 5+ servings (colorful variety)
• Fruits: 2-3 servings
• Protein: lentils, beans, eggs, fish, chicken
• Dairy: milk, curd, paneer

**Limit:**
• Processed/packaged foods
• Added sugars and sweets
• Fried foods and excess salt

**Hydration:** 8-10 glasses of water daily

⚕️ *A nutritionist can provide a personalized diet plan.*""",
    },
    {
        "keywords": ["exercise", "workout", "physical activity", "fitness"],
        "response": """🏃 **Exercise for Health:**

**WHO Recommendation:**
• 150-300 minutes moderate activity per week
• 2+ days strength training per week

**Simple Exercises:**
• Brisk walking (free and effective!)
• Yoga (excellent for all ages)
• Cycling, gardening, farm work
• Bodyweight exercises (squats, push-ups)

**Benefits:** Reduces risk of heart disease and diabetes, improves mood, better sleep, stronger bones.

⚠️ *Start gradually. Consult a doctor before starting if you have existing health conditions.*""",
    },
    {
        "keywords": ["pregnancy", "pregnant", "antenatal", "prenatal"],
        "response": """🤱 **Pregnancy Care:**

**Essential Steps:**
• Register at nearest PHC/health center immediately
• At least 4 antenatal visits
• Take folic acid (1st trimester) and iron supplements
• Get required vaccinations (Tetanus Toxoid)
• Monitor blood pressure and blood sugar regularly

🚨 **Warning Signs (Seek immediate care):**
• Vaginal bleeding, severe headache or vision changes
• Swelling of face/hands, reduced fetal movements after 28 weeks

⚕️ *Free antenatal care available under Janani Suraksha Yojana at government hospitals.*""",
    },
    {
        "keywords": ["vaccination", "vaccine", "immunization"],
        "response": """💉 **Vaccination (India):**

**For Children:**
• Birth: BCG, OPV-0, Hepatitis-B
• 6 weeks: DPT, OPV, Hib, Rotavirus
• 9 months: Measles (MR vaccine)
• 15 months: MMR

**For Adults:**
• Flu vaccine: annually
• Hepatitis B: if not vaccinated
• Tetanus: every 10 years
• COVID-19: per government guidelines

**Free Vaccines:** Available at government health centers under the Universal Immunization Programme.

⚕️ *Keep vaccination records updated. Contact your local ANM or health center.*""",
    },
]

SUGGESTED_QUESTIONS = [
    "What are the symptoms of dengue?",
    "How can I reduce fever naturally?",
    "When should I visit a doctor?",
    "How to manage diabetes at home?",
    "What is the treatment for malaria?",
    "How to manage high blood pressure?",
    "First aid for burns?",
    "How to manage anxiety and stress?",
    "What foods should I eat for good health?",
    "What are COVID-19 symptoms?",
    "How to manage a common cold?",
    "What are tuberculosis symptoms?",
]


def get_bot_response(message: str) -> str:
    msg_lower = message.lower()

    # Check knowledge base
    for entry in KNOWLEDGE_BASE:
        for kw in entry["keywords"]:
            if kw in msg_lower:
                return entry["response"]

    # Greetings
    greetings = ["hello", "hi", "hey", "namaste", "good morning", "good afternoon", "good evening"]
    if any(g in msg_lower for g in greetings):
        return """👋 **Hello! Welcome to ArogyaAI Health Assistant!**

I can help you with:
• Health information and symptom guidance
• Disease information and prevention tips
• First aid advice
• Nutrition and wellness guidance
• Guidance on when to seek medical care

Please ask me any health-related question!

⚕️ *I provide general health information only. Always consult a qualified doctor for medical diagnosis and treatment.*"""

    # Thanks
    if any(w in msg_lower for w in ["thank", "thanks", "dhanyavaad"]):
        return "You're welcome! 😊 Stay healthy and don't hesitate to ask if you have more health questions. Take care! 🏥"

    # Default
    return """I understand you have a health concern. Here's what I recommend:

1. **Describe your symptoms** using the AI Symptom Checker for a detailed analysis
2. **Use the Voice Assistant** to speak your symptoms aloud
3. **Consult a Healthcare Professional** for accurate diagnosis

🏥 **Emergency?** Call **108** immediately.

You can ask me about: dengue, malaria, fever, diabetes, hypertension, COVID-19, first aid, pregnancy, vaccinations, anxiety, diet, exercise, and more!

⚕️ *This assistant provides general health information only and does not replace professional medical advice.*"""
