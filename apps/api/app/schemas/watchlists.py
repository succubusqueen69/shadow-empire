from pydantic import BaseModel


class WatchlistCreate(BaseModel):
    user_id: str
    name: str


class WatchlistAssetCreate(BaseModel):
    symbol: str