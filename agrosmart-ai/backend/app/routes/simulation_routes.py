"""
AgroSmart AI - What-If Field Simulation Routes
Simulates alternate soil, rainfall, and climate scenarios, generating comparative rankings
and sensitivity insights.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.database.connection import get_db
from backend.app.models.entities import Simulation, Field
from backend.app.schemas.payloads import SimulationRequest
from ml.what_if.simulator import run_simulation

router = APIRouter(prefix="/api/simulations", tags=["What-If Simulation"])

@router.post("")
def simulate_scenario(payload: SimulationRequest, db: Session = Depends(get_db)):
    result = run_simulation(
        baseline_inputs=payload.baseline_inputs,
        simulated_inputs=payload.simulated_inputs
    )

    if payload.field_id:
        field = db.query(Field).filter(Field.id == payload.field_id).first()
        if field:
            sim_record = Simulation(
                field_id=field.id,
                original_inputs=payload.baseline_inputs,
                simulated_inputs=payload.simulated_inputs,
                simulation_results=result
            )
            db.add(sim_record)
            db.commit()

    return result
