"""
AgroSmart AI - Weather Advisory Routes
Live Open-Meteo API integrations providing 7-day agricultural forecasts and alerts.
"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from backend.app.database.connection import get_db
from backend.app.models.entities import Field, WeatherRecord
from backend.app.services.weather_service import fetch_weather_data

router = APIRouter(prefix="/api/weather", tags=["Weather Advisory"])

@router.get("/forecast")
async def get_weather_forecast(
    latitude: Optional[float] = Query(None, description="Field latitude"),
    longitude: Optional[float] = Query(None, description="Field longitude"),
    district: Optional[str] = Query(None, description="Agricultural district name (e.g. Thanjavur, Coimbatore)")
):
    weather = await fetch_weather_data(latitude=latitude, longitude=longitude, district_name=district)
    return weather

@router.get("/{field_id}")
async def get_field_weather(field_id: str, db: Session = Depends(get_db)):
    field = db.query(Field).filter(Field.id == field_id).first()
    lat = field.latitude if field else None
    lon = field.longitude if field else None
    district = field.district if field else "Thanjavur"

    weather = await fetch_weather_data(latitude=lat, longitude=lon, district_name=district)

    # Persist snapshot if field exists
    if field:
        curr = weather.get("current", {})
        rec = WeatherRecord(
            field_id=field.id,
            temperature=curr.get("temperature", 28.0),
            humidity=curr.get("humidity", 70.0),
            rainfall=curr.get("precipitation", 0.0),
            weather_condition=curr.get("condition_en", "Clear")
        )
        db.add(rec)
        db.commit()

    return weather
