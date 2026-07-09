from pydantic import BaseModel
from typing import Optional, List


class InteractionCreate(BaseModel):
    doctor_name: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    topics: Optional[List[str]] = None
    sentiment: Optional[str] = None
    materials_shared: Optional[List[str]] = None
    samples_distributed: Optional[List[str]] = None
    outcome: Optional[str] = None
    summary: Optional[str] = None