"""
AgroSmart AI - Reports Management Routes
Enables farmers to view, retrieve, and store comprehensive agronomic decision reports.
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from datetime import datetime
from backend.app.database.connection import get_db
from backend.app.models.entities import Report, User, Field
from backend.app.schemas.payloads import ReportCreate
from backend.app.services.auth_service import get_current_user_id

router = APIRouter(prefix="/api/reports", tags=["Reports"])

@router.post("")
def save_report(
    payload: ReportCreate,
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    # Ensure user exists
    user = db.query(User).filter(User.id == current_user_id).first()
    if not user:
        user = User(
            id=current_user_id,
            name="Demo Farmer",
            email="demo.farmer@agrosmart.ai",
            password_hash="demo_hash",
            preferred_language="en"
        )
        db.add(user)
        db.commit()

    report = Report(
        user_id=current_user_id,
        field_id=payload.field_id,
        report_title=payload.report_title,
        report_data=payload.report_data,
        created_at=datetime.utcnow()
    )
    db.add(report)
    db.commit()
    db.refresh(report)
    return report

@router.get("")
def list_reports(
    current_user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    reports = db.query(Report).filter(Report.user_id == current_user_id).order_by(Report.created_at.desc()).all()
    if not reports:
        # Generate initial sample report
        sample_report = Report(
            id="sample-rep-01",
            user_id=current_user_id,
            field_id="sample-field-cauvery-01",
            report_title="Cauvery Delta Paddy Pre-Sowing Advisory",
            report_data={
                "field_name": "Cauvery Basin Paddy Plot A",
                "soil_summary": {"overall_index": 82.5, "grade": "GOOD", "grade_ta": "நல்ல வளம்"},
                "top_crop": "Rice (Paddy)",
                "tamil_crop": "நெல்",
                "fertilizer_plan": "Urea: 78kg, DAP: 53kg, MOP: 40kg",
                "recommendation_source": "ICAR & TNAU Guidelines",
                "weather_summary": "Favorable monsoon outlook with moderate showers"
            },
            created_at=datetime.utcnow()
        )
        db.add(sample_report)
        db.commit()
        reports = [sample_report]
    return reports

@router.get("/{report_id}")
def get_report(report_id: str, db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    return report
