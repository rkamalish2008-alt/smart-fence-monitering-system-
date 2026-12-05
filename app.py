"""
AgriShield IoT & AI Smart Electric Fence - FastAPI Backend Server
Serves static frontend assets and provides high-performance REST APIs
backed by SQLite database (agri_fence.db).
"""

import os
from typing import Optional, List, Dict, Any
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

import database

# Initialize FastAPI application
app = FastAPI(
    title="AgriShield Smart Fence IoT & AI Backend",
    description="Backend API and Database Engine for Agricultural Electric Fence Monitoring, Telemetry, and AI Vision Surveillance.",
    version="2.0.0"
)

# Enable CORS for local and LAN access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# --- Pydantic Data Models ---
class StatusUpdateRequest(BaseModel):
    voltage: Optional[float] = Field(None, ge=0.0, le=20.0, description="Fence voltage in kV")
    breaker_open: Optional[int] = Field(None, description="0 for Closed (ON), 1 for Open (OFF)")
    sound_enabled: Optional[int] = Field(None, description="0 for Sound Muted, 1 for Sound ON")
    fence_status: Optional[str] = Field(None, description="ACTIVE, WARNING 1, WARNING 2, POWER OFF")
    touch_object: Optional[str] = Field(None, description="animal, branch, metal, or null")
    risk_level: Optional[str] = Field(None, description="LOW, MEDIUM, HIGH, CRITICAL")

class LogCreateRequest(BaseModel):
    timestamp: str = Field(..., description="Timestamp string e.g. 10:45:20 AM")
    category: str = Field(..., description="Log category e.g. Voltage Surge, Animal Intrusion")
    details: str = Field(..., description="Detailed log description")
    recipient: str = Field(..., description="Target SMS recipient or Control Console")
    status: str = Field(default="Dispatched 📡", description="Delivery status")
    tag_class: str = Field(default="tag-normal", description="CSS tag style class")

class MobileLoginRequest(BaseModel):
    phone: str = Field(..., min_length=10, max_length=10, description="10-digit mobile phone number")
    owner_name: str = Field(..., description="Name of the farm owner / operator")
    role: str = Field(default="Primary Farm Owner", description="Role designation")

class CameraDetectionRequest(BaseModel):
    timestamp: str = Field(..., description="Detection timestamp")
    camera_channel: str = Field(..., description="Camera ID or channel name e.g. CAM 1 or Webcam")
    target_type: str = Field(..., description="Human Intruder, Wild Boar, Thermal Anomaly")
    confidence: str = Field(..., description="AI confidence score e.g. 98.4%")
    motion_intensity: int = Field(default=0, ge=0, le=100, description="Motion percentage 0-100")
    zone: Optional[str] = Field(default="", description="Field perimeter zone")

class CameraSnapshotRequest(BaseModel):
    camera_channel: str = Field(..., description="Camera ID or channel")
    image_data: str = Field(..., description="Base64 or data URL image string")
    timestamp: str = Field(..., description="Capture timestamp")

# --- REST API Endpoints ---

@app.get("/api/health", tags=["Health"])
def health_check():
    """System and database healthcheck endpoint."""
    stats = database.get_db_stats()
    return {
        "status": "online",
        "system": "AgriShield Smart Fence Core",
        "database": stats
    }

@app.get("/api/status", tags=["System Status"])
def get_status():
    """Retrieves current persistent electric fence telemetry status."""
    return database.get_system_status()

@app.post("/api/status", tags=["System Status"])
def update_status(payload: StatusUpdateRequest):
    """Updates fence voltage, breaker state, siren mode, or risk level."""
    updated = database.update_system_status(
        voltage=payload.voltage,
        breaker_open=payload.breaker_open,
        sound_enabled=payload.sound_enabled,
        fence_status=payload.fence_status,
        touch_object=payload.touch_object,
        risk_level=payload.risk_level
    )
    return {"message": "Status updated successfully", "data": updated}

@app.get("/api/logs", tags=["Security Logs"])
def get_logs(limit: int = Query(50, ge=1, le=200)):
    """Fetches the latest security telemetry notification logs from SQLite."""
    logs = database.get_logs(limit=limit)
    return {"count": len(logs), "logs": logs}

@app.post("/api/logs", tags=["Security Logs"])
def create_log(payload: LogCreateRequest):
    """Inserts a new security event or alert notification into the database."""
    created = database.add_log(
        timestamp=payload.timestamp,
        category=payload.category,
        details=payload.details,
        recipient=payload.recipient,
        status=payload.status,
        tag_class=payload.tag_class
    )
    return {"message": "Log created successfully", "log": created}

@app.delete("/api/logs", tags=["Security Logs"])
def clear_all_logs():
    """Clears all security logs from the database."""
    database.clear_logs()
    return {"message": "All security logs cleared from SQLite database."}

@app.get("/api/mobile-auth", tags=["Mobile Authentication"])
def get_mobile():
    """Retrieves current authorized owner mobile number and control credentials."""
    return database.get_mobile_auth()

@app.post("/api/mobile-auth/login", tags=["Mobile Authentication"])
def login_mobile(payload: MobileLoginRequest):
    """Authenticates and links owner mobile phone number for security alerts and remote control."""
    auth = database.set_mobile_auth(
        phone=payload.phone,
        owner_name=payload.owner_name,
        role=payload.role,
        is_logged_in=1
    )
    return {"message": "Mobile authenticated & linked successfully", "data": auth}

@app.post("/api/mobile-auth/disconnect", tags=["Mobile Authentication"])
def disconnect_mobile():
    """Unlinks mobile number and locks remote system controls."""
    auth = database.disconnect_mobile_auth()
    return {"message": "Mobile disconnected. System controls locked.", "data": auth}

@app.post("/api/camera/detection", tags=["AI Vision Telemetry"])
def record_detection(payload: CameraDetectionRequest):
    """Persists a human movement or animal intrusion detected by the AI camera."""
    detection = database.record_camera_detection(
        timestamp=payload.timestamp,
        camera_channel=payload.camera_channel,
        target_type=payload.target_type,
        confidence=payload.confidence,
        motion_intensity=payload.motion_intensity,
        zone=payload.zone or ""
    )
    return {"message": "Detection recorded in database", "data": detection}

@app.get("/api/camera/detections", tags=["AI Vision Telemetry"])
def get_detections(limit: int = Query(20, ge=1, le=100)):
    """Retrieves recent AI camera detections."""
    detections = database.get_camera_detections(limit=limit)
    return {"count": len(detections), "detections": detections}

@app.post("/api/camera/snapshot", tags=["AI Vision Telemetry"])
def save_snapshot(payload: CameraSnapshotRequest):
    """Saves a captured frame photo snapshot into the SQLite database."""
    res = database.save_camera_snapshot(
        camera_channel=payload.camera_channel,
        image_data=payload.image_data,
        timestamp=payload.timestamp
    )
    return {"message": "Camera snapshot archived in SQLite", "data": res}

@app.get("/api/db/stats", tags=["Database"])
def get_stats():
    """Returns database telemetry, file size, and table row counts."""
    return database.get_db_stats()

# --- Frontend Static Files Serving ---
@app.get("/", tags=["Frontend"])
def serve_index():
    return FileResponse(os.path.join(BASE_DIR, "index.html"))

@app.get("/index.html", tags=["Frontend"])
def serve_index_html():
    return FileResponse(os.path.join(BASE_DIR, "index.html"))

# Mount remaining static assets (CSS, JS, images)
app.mount("/", StaticFiles(directory=BASE_DIR), name="static")

if __name__ == "__main__":
    import uvicorn
    import socket

    port = int(os.getenv("PORT", 0))
    if port == 0:
        # Check if 8000 is available, otherwise use 8001
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            if s.connect_ex(('127.0.0.1', 8000)) != 0:
                port = 8000
            else:
                port = 8001
    print(f"Starting AgriShield backend on port {port}...")
    uvicorn.run("app:app", host="0.0.0.0", port=port, reload=False)
