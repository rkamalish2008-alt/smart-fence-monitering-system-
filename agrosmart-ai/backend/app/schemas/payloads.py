"""
AgroSmart AI - Pydantic Request & Response Validation Schemas
Enforces strict typing, measurement units, bounds, and clear documentation.
"""

from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field
from datetime import datetime

# ----------------- AUTH SCHEMAS -----------------
class UserRegister(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, example="Murugan Raman")
    email: str = Field(..., min_length=5, max_length=120, example="farmer@agrosmart.ai")
    password: str = Field(..., min_length=6, example="AgroSecure2026")
    preferred_language: Optional[str] = Field("en", example="ta")

class UserLogin(BaseModel):
    email: str = Field(..., min_length=5, max_length=120, example="farmer@agrosmart.ai")
    password: str = Field(..., example="AgroSecure2026")

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    name: str
    email: str
    preferred_language: str

class UserProfile(BaseModel):
    id: str
    name: str
    email: str
    preferred_language: str
    created_at: datetime

# ----------------- FIELD SCHEMAS -----------------
class FieldCreate(BaseModel):
    field_name: str = Field(..., min_length=2, example="Cauvery Delta Main Field")
    state: str = Field("Tamil Nadu", example="Tamil Nadu")
    district: str = Field("Thanjavur", example="Thanjavur")
    village: Optional[str] = Field("Kallanai", example="Kallanai")
    latitude: Optional[float] = Field(None, example=10.7870)
    longitude: Optional[float] = Field(None, example=79.1378)
    soil_type: str = Field("Clay loam", example="Clay loam")
    area: float = Field(1.0, gt=0, example=2.5)
    area_unit: str = Field("acre", example="acre")
    farming_type: str = Field("Conventional", example="Conventional")
    preferred_crop_category: Optional[str] = Field(None, example="Cereal")

class FieldResponse(BaseModel):
    id: str
    user_id: str
    field_name: str
    state: str
    district: str
    village: Optional[str]
    latitude: Optional[float]
    longitude: Optional[float]
    soil_type: str
    area: float
    area_unit: str
    farming_type: str
    created_at: datetime

# ----------------- SOIL SCHEMAS -----------------
class SoilAnalysisRequest(BaseModel):
    field_id: Optional[str] = None
    nitrogen: float = Field(..., ge=0, le=1000, description="Available N in kg/ha or kg/acre", example=90.0)
    phosphorus: float = Field(..., ge=0, le=500, description="Available P in kg/ha or kg/acre", example=42.0)
    potassium: float = Field(..., ge=0, le=1200, description="Available K in kg/ha or kg/acre", example=43.0)
    ph: float = Field(..., ge=3.0, le=11.0, description="Soil pH Reaction", example=6.5)
    organic_carbon: Optional[float] = Field(0.60, ge=0.01, le=10.0, description="Organic Carbon %", example=0.65)
    moisture: Optional[float] = Field(35.0, ge=0.0, le=100.0, description="Soil moisture %", example=40.0)
    measurement_units: Optional[str] = Field("kg/ha", example="kg/ha")
    soil_type: Optional[str] = Field("Clay loam", example="Clay loam")

# ----------------- CROP RECOMMENDATION SCHEMAS -----------------
class CropRecommendationRequest(BaseModel):
    field_id: Optional[str] = None
    nitrogen: float = Field(..., ge=0, le=1000, example=90.0)
    phosphorus: float = Field(..., ge=0, le=500, example=42.0)
    potassium: float = Field(..., ge=0, le=1200, example=43.0)
    temperature: float = Field(..., ge=-5.0, le=55.0, example=24.5)
    humidity: float = Field(..., ge=5.0, le=100.0, example=80.0)
    ph: float = Field(..., ge=3.0, le=11.0, example=6.5)
    rainfall: float = Field(..., ge=0.0, le=1000.0, example=210.0)
    algorithm: Optional[str] = Field("random_forest", example="random_forest")

# ----------------- FERTILIZER SCHEMAS -----------------
class FertilizerRecommendationRequest(BaseModel):
    field_id: Optional[str] = None
    crop_name: str = Field(..., min_length=2, example="rice")
    nitrogen: float = Field(..., ge=0, example=85.0)
    phosphorus: float = Field(..., ge=0, example=40.0)
    potassium: float = Field(..., ge=0, example=45.0)
    ph: float = Field(..., ge=3.0, le=11.0, example=6.8)
    organic_carbon: Optional[float] = Field(0.60, example=0.65)
    moisture: Optional[float] = Field(35.0, example=35.0)
    land_area: float = Field(1.0, gt=0, example=2.0)
    area_unit: str = Field("acre", example="acre")
    growth_stage: Optional[str] = Field("all_stages", example="all_stages")
    soil_type: Optional[str] = Field("Clay loam", example="Clay loam")
    farming_type: Optional[str] = Field("Integrated", example="Integrated")

# ----------------- SIMULATION SCHEMAS -----------------
class SimulationRequest(BaseModel):
    field_id: Optional[str] = None
    baseline_inputs: Dict[str, float]
    simulated_inputs: Dict[str, float]

# ----------------- REPORT SCHEMAS -----------------
class ReportCreate(BaseModel):
    field_id: Optional[str] = None
    report_title: str = Field("AgroSmart Field Analysis & Advisory Report", example="Field #1 Report")
    report_data: Dict[str, Any]
