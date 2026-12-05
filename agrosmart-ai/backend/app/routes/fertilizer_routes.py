"""
AgroSmart AI - AI Fertilizer Recommendation Routes
Delivers scientific, verified agronomic fertilizer dosages based on nutrient deficit calculations,
crop growth stages, organic alternatives, biofertilizers, and safety precautions.
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.database.connection import get_db
from backend.app.models.entities import FertilizerRecommendation, Field
from backend.app.schemas.payloads import FertilizerRecommendationRequest
from ml.fertilizer_engine.recommender import generate_fertilizer_recommendation

router = APIRouter(prefix="/api/fertilizers", tags=["Fertilizer Recommendation"])

@router.post("/recommend")
def recommend_fertilizers(payload: FertilizerRecommendationRequest, db: Session = Depends(get_db)):
    result = generate_fertilizer_recommendation(
        crop_name=payload.crop_name,
        soil_n=payload.nitrogen,
        soil_p=payload.phosphorus,
        soil_k=payload.potassium,
        soil_ph=payload.ph,
        organic_carbon=payload.organic_carbon or 0.60,
        moisture=payload.moisture or 35.0,
        land_area=payload.land_area,
        area_unit=payload.area_unit,
        growth_stage=payload.growth_stage or "all_stages",
        soil_type=payload.soil_type or "Clay loam",
        farming_type=payload.farming_type or "Integrated"
    )

    # Persist recommendation to DB if linked to field
    if payload.field_id:
        field = db.query(Field).filter(Field.id == payload.field_id).first()
        if field:
            chem = result["chemical_fertilizers_summary"]
            rec = FertilizerRecommendation(
                field_id=field.id,
                crop_name=result["crop_name"],
                fertilizer_name="Integrated Chemical & Organic Schedule",
                fertilizer_category="Hybrid",
                dosage=f"Urea: {chem['urea_kg']}kg, DAP: {chem['dap_kg']}kg, MOP: {chem['mop_kg']}kg",
                application_stage="Basal, Vegetative, Panicle Initiation",
                application_guidance=f"Target NPK: {result['total_nutrient_requirement']}",
                recommendation_source=result["recommendation_source"]
            )
            db.add(rec)
            db.commit()

    return result
