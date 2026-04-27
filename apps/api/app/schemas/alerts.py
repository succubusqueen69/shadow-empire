from pydantic import BaseModel


class AlertCreate(BaseModel):
    user_id: str
    type: str
    title: str
    body: str
    asset_symbol: str | None = None
    wallet_address: str | None = None