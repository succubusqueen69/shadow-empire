from pydantic import BaseModel


class BriefingCreate(BaseModel):
    user_id: str | None = None
    summary: str