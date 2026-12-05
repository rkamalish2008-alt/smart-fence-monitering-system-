"""
AgroSmart AI - SQLAlchemy Database Models
Implements User, Field, SoilTest, WeatherRecord, CropRecommendation,
FertilizerRecommendation, Simulation, and Report tables with constraints and indexes.
"""

import uuid
from datetime import datetime
from sqlalchemy import (
    Column,
    String,
    Float,
    DateTime,
    ForeignKey,
    Text,
    JSON,
    Integer
)
from sqlalchemy.orm import relationship
from backend.app.database.connection import Base

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    name = Column(String(120), nullable=False)
    email = Column(String(180), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    preferred_language = Column(String(10), default="en")  # 'en' or 'ta'
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    fields = relationship("Field", back_populates="owner", cascade="all, delete-orphan")
    reports = relationship("Report", back_populates="user", cascade="all, delete-orphan")

class Field(Base):
    __tablename__ = "fields"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False, index=True)
    field_name = Column(String(120), nullable=False)
    state = Column(String(100), default="Tamil Nadu")
    district = Column(String(100), default="Thanjavur")
    village = Column(String(100), default="Kallanai")
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    soil_type = Column(String(80), default="Clay loam")
    area = Column(Float, default=1.0)
    area_unit = Column(String(20), default="acre")  # 'acre' or 'hectare'
    farming_type = Column(String(40), default="Conventional")  # 'Organic' or 'Conventional'
    preferred_crop_category = Column(String(80), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    owner = relationship("User", back_populates="fields")
    soil_tests = relationship("SoilTest", back_populates="field", cascade="all, delete-orphan")
    crop_recommendations = relationship("CropRecommendation", back_populates="field", cascade="all, delete-orphan")
    fertilizer_recommendations = relationship("FertilizerRecommendation", back_populates="field", cascade="all, delete-orphan")
    simulations = relationship("Simulation", back_populates="field", cascade="all, delete-orphan")
    reports = relationship("Report", back_populates="field", cascade="all, delete-orphan")

class SoilTest(Base):
    __tablename__ = "soil_tests"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    field_id = Column(String(36), ForeignKey("fields.id"), nullable=False, index=True)
    nitrogen = Column(Float, nullable=False)
    phosphorus = Column(Float, nullable=False)
    potassium = Column(Float, nullable=False)
    ph = Column(Float, nullable=False)
    organic_carbon = Column(Float, default=0.60)
    moisture = Column(Float, default=30.0)
    measurement_units = Column(String(30), default="kg/ha")
    health_index = Column(Float, nullable=True)
    health_grade = Column(String(30), nullable=True)
    test_date = Column(DateTime, default=datetime.utcnow)

    # Relationship
    field = relationship("Field", back_populates="soil_tests")

class WeatherRecord(Base):
    __tablename__ = "weather_records"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    field_id = Column(String(36), ForeignKey("fields.id"), nullable=True, index=True)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    rainfall = Column(Float, nullable=False)
    weather_condition = Column(String(100), default="Clear")
    forecast_date = Column(DateTime, default=datetime.utcnow)

class CropRecommendation(Base):
    __tablename__ = "crop_recommendations"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    field_id = Column(String(36), ForeignKey("fields.id"), nullable=False, index=True)
    crop_name = Column(String(100), nullable=False)
    tamil_name = Column(String(100), nullable=True)
    suitability_score = Column(Float, nullable=False)
    rank = Column(Integer, default=1)
    explanation = Column(Text, nullable=True)
    model_version = Column(String(50), default="v1.2.0")
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationship
    field = relationship("Field", back_populates="crop_recommendations")

class FertilizerRecommendation(Base):
    __tablename__ = "fertilizer_recommendations"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    field_id = Column(String(36), ForeignKey("fields.id"), nullable=False, index=True)
    crop_name = Column(String(100), nullable=False)
    fertilizer_name = Column(String(120), nullable=False)
    fertilizer_category = Column(String(60), nullable=False)  # 'Chemical', 'Organic', 'Biofertilizer'
    dosage = Column(String(100), nullable=True)
    application_stage = Column(String(120), nullable=True)
    application_guidance = Column(Text, nullable=True)
    recommendation_source = Column(String(150), default="ICAR & TNAU Standards")
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationship
    field = relationship("Field", back_populates="fertilizer_recommendations")

class Simulation(Base):
    __tablename__ = "simulations"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    field_id = Column(String(36), ForeignKey("fields.id"), nullable=True, index=True)
    original_inputs = Column(JSON, nullable=False)
    simulated_inputs = Column(JSON, nullable=False)
    simulation_results = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationship
    field = relationship("Field", back_populates="simulations")

class Report(Base):
    __tablename__ = "reports"

    id = Column(String(36), primary_key=True, default=generate_uuid)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False, index=True)
    field_id = Column(String(36), ForeignKey("fields.id"), nullable=True, index=True)
    report_title = Column(String(200), default="AgroSmart Comprehensive Advisory Report")
    report_data = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="reports")
    field = relationship("Field", back_populates="reports")
