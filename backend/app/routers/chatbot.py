from fastapi import APIRouter, Depends
from app.schemas.user import UserResponse
from app.schemas.chatbot import ChatMessage, ChatResponse
from app.core.security import get_current_user
from app.services.chatbot_service import get_bot_response, SUGGESTED_QUESTIONS


router = APIRouter()


@router.post("/message", response_model=ChatResponse)
def send_message(
    msg: ChatMessage,
    current_user: UserResponse = Depends(get_current_user),
):
    response = get_bot_response(msg.message)
    return ChatResponse(response=response, suggestions=SUGGESTED_QUESTIONS[:6])


@router.get("/suggestions")
def get_suggestions(current_user: UserResponse = Depends(get_current_user)):
    return {"suggestions": SUGGESTED_QUESTIONS}

