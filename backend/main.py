from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from app.routers import auth, symptoms, health_records, reminders, prescriptions, chatbot
from app.core.config import settings


app = FastAPI(
    title="ArogyaAI - Rural Healthcare Assistant API",
    description="AI-powered healthcare assistant for rural communities",
    version="1.0.0",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Setup uploads directory for static file serving
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Include all API routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(symptoms.router, prefix="/api/symptoms", tags=["Symptoms"])
app.include_router(health_records.router, prefix="/api/records", tags=["Health Records"])
app.include_router(reminders.router, prefix="/api/reminders", tags=["Reminders"])
app.include_router(prescriptions.router, prefix="/api/prescriptions", tags=["Prescriptions"])
app.include_router(chatbot.router, prefix="/api/chatbot", tags=["Chatbot"])


@app.get("/", tags=["Root"])
def root():
    return {
        "message": "Welcome to ArogyaAI Backend API",
        "version": "1.0.0",
        "docs_url": "/docs",
    }


@app.get("/health", tags=["Root"])
def health_check():
    return {"status": "healthy", "service": "ArogyaAI API"}
