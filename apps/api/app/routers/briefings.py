from fastapi import APIRouter
from app.core.db import supabase
from app.schemas.briefings import BriefingCreate

router = APIRouter(prefix="/briefings", tags=["briefings"])


@router.get("")
def list_briefings():
    response = supabase.table("market_briefings").select("*").order("created_at", desc=True).execute()
    return response.data


@router.post("")
def create_briefing(payload: BriefingCreate):
    response = supabase.table("market_briefings").insert(
        {
            "user_id": payload.user_id,
            "summary": payload.summary,
        }
    ).execute()
    return response.data