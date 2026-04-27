from fastapi import APIRouter, HTTPException
from app.core.db import supabase
from app.schemas.watchlists import WatchlistCreate, WatchlistAssetCreate

router = APIRouter(prefix="/watchlists", tags=["watchlists"])


@router.get("")
def list_watchlists():
    response = supabase.table("watchlists").select("*").order("created_at", desc=True).execute()
    return response.data


@router.post("")
def create_watchlist(payload: WatchlistCreate):
    response = supabase.table("watchlists").insert(
        {
            "user_id": payload.user_id,
            "name": payload.name,
        }
    ).execute()
    return response.data


@router.post("/{watchlist_id}/assets")
def add_watchlist_asset(watchlist_id: str, payload: WatchlistAssetCreate):
    existing = supabase.table("watchlists").select("id").eq("id", watchlist_id).execute()
    if not existing.data:
        raise HTTPException(status_code=404, detail="Watchlist not found")

    response = supabase.table("watchlist_assets").insert(
        {
            "watchlist_id": watchlist_id,
            "symbol": payload.symbol.upper(),
        }
    ).execute()
    return response.data