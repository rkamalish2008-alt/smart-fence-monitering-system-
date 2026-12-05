"""
AgroSmart AI - Field Management Routes
Endpoints for registering agricultural fields, listing farmer holdings, and retrieving field summaries.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from backend.app.database.connection import get_db
from backend.app.models.entities import Field, User
from backend.app.schemas.payloads import FieldCreate, FieldResponse
from backend.app.services.auth_service import get_current_user_id

router = APIRouter(prefix="/api/fields", tags=["Fields"])

@router.post("", response_model=FieldResponse)
def create_field(
    payload: FieldCreate,
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    # Ensure user exists or create demo user
    user = db.query(User).filter(User.id == current_user_id).first()
    if not user:
        user = User(
            id=current_user_id,
            name="Demo Farmer",
            email="demo.farmer@agrosmart.ai",
            password_hash="demo_hashed_placeholder",
            preferred_language="en"
        )
        db.add(user)
        db.commit()

    field = Field(
        user_id=current_user_id,
        field_name=payload.field_name,
        state=payload.state,
        district=payload.district,
        village=payload.village,
        latitude=payload.latitude,
        longitude=payload.longitude,
        soil_type=payload.soil_type,
        area=payload.area,
        area_unit=payload.area_unit,
        farming_type=payload.farming_type,
        preferred_crop_category=payload.preferred_crop_category
    )
    db.add(field)
    db.commit()
    db.refresh(field)
    return field

@router.get("", response_model=List[FieldResponse])
def list_fields(
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    fields = db.query(Field).filter(Field.user_id == current_user_id).all()
    if not fields:
        # Return default seed sample fields so dashboard is immediately rich and illustrative
        sample_field = Field(
            id="sample-field-cauvery-01",
            user_id=current_user_id,
            field_name="Cauvery Basin Paddy Plot A",
            state="Tamil Nadu",
            district="Thanjavur",
            village="Thiruvaiyaru",
            latitude=10.8785,
            longitude=79.1065,
            soil_type="Clay loam",
            area=3.5,
            area_unit="acre",
            farming_type="Conventional"
        )
        sample_field_2 = Field(
            id="sample-field-kongu-02",
            user_id=current_user_id,
            field_name="Kongu Upland Cotton Plot B",
            state="Tamil Nadu",
            district="Coimbatore",
            village="Pollachi",
            latitude=10.6609,
            longitude=77.0048,
            soil_type="Black soil",
            area=2.0,
            area_unit="acre",
            farming_type="Integrated"
        )
        db.add(sample_field)
        db.add(sample_field_2)
        db.commit()
        fields = [sample_field, sample_field_2]
    return fields

@router.get("/{field_id}", response_model=FieldResponse)
def get_field(field_id: str, db: Session = Depends(get_db)):
    field = db.query(Field).filter(Field.id == field_id).first()
    if not field:
        raise HTTPException(status_code=404, detail="Field not found")
    return field

@router.delete("/{field_id}")
def delete_field(
    field_id: str,
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    field = db.query(Field).filter(Field.id == field_id).first()
    if not field:
        raise HTTPException(status_code=404, detail="Field not found")
    db.delete(field)
    db.commit()
    return {"status": "success", "message": "Field deleted successfully"}
