from pydantic import BaseModel


class WalletCreate(BaseModel):
    user_id: str
    address: str
    label: str | None = None
    chain: str = "ethereum"