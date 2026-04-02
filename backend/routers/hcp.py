from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
from database import get_db

router = APIRouter(
    prefix="/api/hcps",
    tags=["hcps"],
)

@router.post("/", response_model=schemas.HCP)
def create_hcp(hcp: schemas.HCPCreate, db: Session = Depends(get_db)):
    db_hcp = models.HCP(name=hcp.name, specialty=hcp.specialty)
    db.add(db_hcp)
    db.commit()
    db.refresh(db_hcp)
    return db_hcp

@router.get("/", response_model=List[schemas.HCP])
def read_hcps(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    hcps = db.query(models.HCP).offset(skip).limit(limit).all()
    return hcps

@router.get("/{hcp_id}", response_model=schemas.HCP)
def read_hcp(hcp_id: int, db: Session = Depends(get_db)):
    db_hcp = db.query(models.HCP).filter(models.HCP.id == hcp_id).first()
    if db_hcp is None:
        raise HTTPException(status_code=404, detail="HCP not found")
    return db_hcp
