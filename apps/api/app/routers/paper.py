from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException
from app.core.db import supabase
from app.schemas.paper import PaperPositionCreate, PaperPositionClose

router = APIRouter(prefix="/paper-positions", tags=["paper-positions"])


@router.get("")
def list_paper_positions():
    response = supabase.table("paper_positions").select("*").order("opened_at", desc=True).execute()
    return response.data


@router.post("")
def create_paper_position(payload: PaperPositionCreate):
    response = supabase.table("paper_positions").insert(
        {
            "user_id": payload.user_id,
            "symbol": payload.symbol.upper(),
            "side": payload.side.lower(),
            "entry_price": payload.entry_price,
            "quantity": payload.quantity,
            "status": "open",
        }
    ).execute()
    return response.data


@router.patch("/{position_id}/close")
def close_paper_position(position_id: str, payload: PaperPositionClose):
    existing = supabase.table("paper_positions").select("id,status").eq("id", position_id).execute()
    if not existing.data:
        raise HTTPException(status_code=404, detail="Position not found")

    response = supabase.table("paper_positions").update(
        {
            "exit_price": payload.exit_price,
            "status": "closed",
            "closed_at": datetime.now(timezone.utc).isoformat(),
        }
    ).eq("id", position_id).execute()
    return response.data


@router.delete("/{position_id}")
def delete_paper_position(position_id: str):
    response = supabase.table("paper_positions").delete().eq("id", position_id).execute()
    return response.data