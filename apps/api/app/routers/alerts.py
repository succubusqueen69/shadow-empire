from fastapi import APIRouter, HTTPException
from app.core.db import supabase
from app.schemas.alerts import AlertCreate

router = APIRouter(prefix="/alerts", tags=["alerts"])


@router.get("")
def list_alerts():
    response = supabase.table("alerts").select("*").order("created_at", desc=True).execute()
    return response.data


@router.post("")
def create_alert(payload: AlertCreate):
    response = supabase.table("alerts").insert(
        {
            "user_id": payload.user_id,
            "type": payload.type,
            "title": payload.title,
            "body": payload.body,
            "asset_symbol": payload.asset_symbol,
            "wallet_address": payload.wallet_address,
        }
    ).execute()
    return response.data


@router.patch("/{alert_id}/read")
def mark_alert_read(alert_id: str):
    existing = supabase.table("alerts").select("id").eq("id", alert_id).execute()
    if not existing.data:
        raise HTTPException(status_code=404, detail="Alert not found")

    response = supabase.table("alerts").update({"is_read": True}).eq("id", alert_id).execute()
    return response.data