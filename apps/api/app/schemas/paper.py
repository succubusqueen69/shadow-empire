from pydantic import BaseModel


class PaperPositionCreate(BaseModel):
    user_id: str
    symbol: str
    side: str
    entry_price: float
    quantity: float


class PaperPositionClose(BaseModel):
    exit_price: float