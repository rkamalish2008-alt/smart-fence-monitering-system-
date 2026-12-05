"""
AgroSmart AI - Backend REST API Service
Main FastAPI entrypoint integrating AI/ML models, agronomic decision engines,
PostgreSQL/SQLite database, and Open-Meteo live weather services.
"""

import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.database.connection import engine, Base
from backend.app.routes import (
    auth_routes,
    field_routes,
    soil_routes,
    crop_routes,
    fertilizer_routes,
    simulation_routes,
    weather_routes,
    report_routes
)
from ml.crop_model.predict import crop_predictor

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AgroSmart AI API",
    description="AI-Powered Crop Suitability, Soil Health Analysis and Smart Fertilizer Recommendation Platform",
    version="1.2.0"
)

# CORS configuration for web and mobile clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(auth_routes.router)
app.include_router(field_routes.router)
app.include_router(soil_routes.router)
app.include_router(crop_routes.router)
app.include_router(fertilizer_routes.router)
app.include_router(simulation_routes.router)
app.include_router(weather_routes.router)
app.include_router(report_routes.router)

@app.get("/api")
def root_api():
    return {
        "platform": "AgroSmart AI Platform",
        "tagline": "Smart Farming Starts with Smart Decisions.",
        "version": "v1.2.0",
        "docs_url": "/docs",
        "status": "online"
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "AgroSmart AI Backend",
        "model_version": crop_predictor.model_version,
        "model_ready": crop_predictor.is_ready,
        "classes_supported": len(crop_predictor.classes),
        "database": "connected",
        "bilingual_support": ["en", "ta"]
    }

# Mount static build of React web client if available
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

web_dist_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "web", "dist"))
if os.path.exists(web_dist_path):
    app.mount("/assets", StaticFiles(directory=os.path.join(web_dist_path, "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        file_path = os.path.join(web_dist_path, full_path)
        if full_path and os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(web_dist_path, "index.html"))

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("backend.app.main:app", host="0.0.0.0", port=port, reload=True)
