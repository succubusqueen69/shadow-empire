from fastapi import APIRouter
from app.core.db import supabase
from app.schemas.wallets import WalletCreate

router = APIRouter(prefix="/wallets", tags=["wallets"])


@router.get("")
def list_wallets():
    response = supabase.table("tracked_wallets").select("*").order("created_at", desc=True).execute()
    return response.data


@router.post("")
def create_wallet(payload: WalletCreate):
    response = supabase.table("tracked_wallets").insert(
        {
            "user_id": payload.user_id,
            "address": payload.address,
            "label": payload.label,
            "chain": payload.chain,
        }
    ).execute()
    return response.data


@router.delete("/{wallet_id}")
def delete_wallet(wallet_id: str):
    response = supabase.table("tracked_wallets").delete().eq("id", wallet_id).execute()
    return response.data