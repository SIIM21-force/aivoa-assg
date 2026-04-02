from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime

# --- Interaction Schemas ---
class InteractionBase(BaseModel):
    date: Optional[datetime] = None
    notes: Optional[str] = None
    structured_data: Optional[str] = None
    summary: Optional[str] = None

class InteractionCreate(InteractionBase):
    hcp_id: int

class Interaction(InteractionBase):
    id: int
    hcp_id: int

    model_config = ConfigDict(from_attributes=True)

# --- HCP Schemas ---
class HCPBase(BaseModel):
    name: str
    specialty: Optional[str] = None

class HCPCreate(HCPBase):
    pass

class HCP(HCPBase):
    id: int
    interactions: List[Interaction] = []

    model_config = ConfigDict(from_attributes=True)
