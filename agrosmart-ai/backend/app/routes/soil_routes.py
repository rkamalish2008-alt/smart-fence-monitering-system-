"""
AgroSmart AI - Soil Health Analysis Routes
Evaluates Macronutrients (N, P, K), Reaction (pH), Organic Carbon, and Moisture
against ICAR & Soil Health Card national guidelines.
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.database.connection import get_db
from backend.app.models.entities import SoilTest, Field
from backend.app.schemas.payloads import SoilAnalysisRequest
from ml.soil_analysis.soil_health_standards import analyze_soil

router = APIRouter(prefix="/api/soil", tags=["Soil Health"])

@router.post("/analyze")
def evaluate_soil_health(payload: SoilAnalysisRequest, db: Session = Depends(get_db)):
    result = analyze_soil(
        nitrogen=payload.nitrogen,
        phosphorus=payload.phosphorus,
        potassium=payload.potassium,
        ph=payload.ph,
        organic_carbon=payload.organic_carbon or 0.60,
        moisture=payload.moisture or 35.0,
        soil_type=payload.soil_type or "Clay loam",
        unit=payload.measurement_units or "kg/ha"
    )

    # If field_id is linked and valid, persist to database
    if payload.field_id:
        field = db.query(Field).filter(Field.id == payload.field_id).first()
        if field:
            soil_record = SoilTest(
                field_id=field.id,
                nitrogen=payload.nitrogen,
                phosphorus=payload.phosphorus,
                potassium=payload.potassium,
                ph=payload.ph,
                organic_carbon=payload.organic_carbon or 0.60,
                moisture=payload.moisture or 35.0,
                measurement_units=payload.measurement_units or "kg/ha",
                health_index=result["overall_index"],
                health_grade=result["health_grade"]
            )
            db.add(soil_record)
            db.commit()

    return result
