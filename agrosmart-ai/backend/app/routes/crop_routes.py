"""
AgroSmart AI - AI Crop Recommendation Routes
Runs Random Forest / XGBoost machine learning inference on field conditions,
generating top 5 ranked crop predictions with suitability explanations and agronomic requirements.
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.database.connection import get_db
from backend.app.models.entities import CropRecommendation, Field
from backend.app.schemas.payloads import CropRecommendationRequest
from ml.crop_model.predict import crop_predictor
from ml.fertilizer_engine.agronomic_data import CROP_AGRONOMIC_PROFILES

router = APIRouter(prefix="/api/crops", tags=["Crop Recommendation"])

@router.post("/recommend")
def recommend_crops(payload: CropRecommendationRequest, db: Session = Depends(get_db)):
    prediction = crop_predictor.predict(
        nitrogen=payload.nitrogen,
        phosphorus=payload.phosphorus,
        potassium=payload.potassium,
        temperature=payload.temperature,
        humidity=payload.humidity,
        ph=payload.ph,
        rainfall=payload.rainfall,
        algorithm=payload.algorithm or "random_forest"
    )

    # Persist top recommendation if field is specified
    if payload.field_id and prediction["recommendations"]:
        field = db.query(Field).filter(Field.id == payload.field_id).first()
        if field:
            top_crop = prediction["recommendations"][0]
            rec = CropRecommendation(
                field_id=field.id,
                crop_name=top_crop["crop_name"],
                tamil_name=top_crop["tamil_name"],
                suitability_score=top_crop["confidence_percentage"],
                rank=1,
                explanation=top_crop["explanation_en"],
                model_version=prediction["model_version"]
            )
            db.add(rec)
            db.commit()

    return prediction

@router.get("/profiles")
def get_crop_profiles():
    """Returns directory of all 22 supported crops with bilingual details and cultivation standards."""
    return {
        "total_crops": len(CROP_AGRONOMIC_PROFILES),
        "crops": CROP_AGRONOMIC_PROFILES
    }
