# AgroSmart AI — REST API Documentation

The AgroSmart AI backend is powered by **FastAPI**, **Pydantic v2**, and **SQLAlchemy**.
Interactive Swagger documentation is available at `http://localhost:8000/docs`.
Interactive ReDoc documentation is available at `http://localhost:8000/redoc`.

---

## 1. Authentication Endpoints

### `POST /api/auth/register`
Creates a new farmer profile and issues a JWT Bearer token.

**Request Body:**
```json
{
  "name": "Murugan Raman",
  "email": "murugan@agrosmart.ai",
  "password": "SecurePassword123",
  "preferred_language": "ta"
}
```

**Response (200 OK):**
```json
{
  "access_token": "eyJhbGciOi...",
  "token_type": "bearer",
  "user_id": "834c2...",
  "name": "Murugan Raman",
  "email": "murugan@agrosmart.ai",
  "preferred_language": "ta"
}
```

### `POST /api/auth/login`
Authenticates existing farmer credentials.

### `GET /api/auth/me`
Retrieves currently logged-in user profile or fallback demo profile.

---

## 2. Soil Health Diagnostic Endpoint

### `POST /api/soil/analyze`
Evaluates macronutrients (N, P, K), soil reaction (pH), organic carbon, and moisture against Indian National Soil Health Card (SHC) benchmarks.

**Request Body:**
```json
{
  "nitrogen": 90.0,
  "phosphorus": 42.0,
  "potassium": 43.0,
  "ph": 6.5,
  "organic_carbon": 0.65,
  "moisture": 35.0,
  "measurement_units": "kg/ha",
  "soil_type": "Clay loam"
}
```

**Response (200 OK):**
```json
{
  "overall_index": 82.5,
  "health_grade": "GOOD",
  "health_grade_ta": "நல்ல வளம்",
  "parameter_statuses": {
    "nitrogen": "LOW",
    "phosphorus": "OPTIMUM",
    "potassium": "OPTIMUM",
    "ph": "NEUTRAL_OPTIMUM",
    "organic_carbon": "MEDIUM",
    "moisture": "OPTIMUM"
  },
  "parameter_scores": {
    "nitrogen": 65,
    "phosphorus": 95,
    "potassium": 92,
    "ph": 98,
    "organic_carbon": 80,
    "moisture": 95
  },
  "recommendations_en": [
    "Nitrogen is deficient (90.0 kg/ha). Apply recommended basal dose of Urea, DAP, or 2 tons/acre Vermicompost."
  ],
  "recommendations_ta": [
    "தழைச்சத்து குறைவாக உள்ளது (90.0 kg/ha). யூரியா, டிஏபி அல்லது எக்கருக்கு 2 டன் மண்புழு உரம் இடவும்."
  ]
}
```

---

## 3. Crop Recommendation Inference Endpoint

### `POST /api/crops/recommend`
Executes Random Forest / XGBoost machine learning inference to rank the 5 most suitable crops with probability confidence scores and agronomic requirements.

**Request Body:**
```json
{
  "nitrogen": 90.0,
  "phosphorus": 42.0,
  "potassium": 43.0,
  "temperature": 24.5,
  "humidity": 80.0,
  "ph": 6.5,
  "rainfall": 210.0,
  "algorithm": "random_forest"
}
```

**Response (200 OK):**
```json
{
  "model_used": "random_forest",
  "model_version": "v1.2.0",
  "is_provisional": false,
  "provisional_reasons": [],
  "recommendations": [
    {
      "rank": 1,
      "crop_id": "rice",
      "crop_name": "Rice (Paddy)",
      "tamil_name": "நெல்",
      "confidence_percentage": 90.1,
      "growing_season": "Kharif / Samba / Navarai",
      "tamil_season": "கார் / சம்பா / நவரை",
      "soil_types": ["Clay loam", "Clay", "Alluvial"],
      "cultivation_considerations": "Requires standing water (2-5 cm) from tillering to flowering.",
      "explanation_en": "Rice (Paddy) is ranked #1 with 90.1% suitability confidence...",
      "explanation_ta": "நெல் 90.1% பொருத்தம் பெற்று #1-வது இடத்தில் உள்ளது..."
    }
  ]
}
```

---

## 4. Fertilizer Recommendation Endpoint

### `POST /api/fertilizers/recommend`
Computes verified nutrient deficits and prescribes exact commercial, organic, and biofertilizer amounts.

**Request Body:**
```json
{
  "crop_name": "rice",
  "nitrogen": 90.0,
  "phosphorus": 42.0,
  "potassium": 43.0,
  "ph": 6.5,
  "land_area": 2.5,
  "area_unit": "acre",
  "farming_type": "Integrated"
}
```

**Response (200 OK):**
```json
{
  "crop_name": "Rice (Paddy)",
  "tamil_crop_name": "நெல்",
  "land_area": 2.5,
  "area_unit": "acre",
  "chemical_fertilizers_summary": {
    "urea_kg": 195.0,
    "urea_bags": 4.3,
    "dap_kg": 132.1,
    "dap_bags": 2.6,
    "mop_kg": 101.3,
    "mop_bags": 2.0
  },
  "growth_stages_schedule": [
    {
      "stage_name": "Basal / Sowing",
      "tamil_stage_name": "அடி உரம் (விதைப்பு/நடவு தருணம்)",
      "timing": "Apply at final field preparation",
      "fertilizers": [...]
    }
  ],
  "organic_alternatives": [...],
  "biofertilizers": [...],
  "special_amendments": [...]
}
```

---

## 5. What-If Simulation Endpoint

### `POST /api/simulations`
Simulates parameter shifts (e.g. drought, flood, pH shift) and returns delta rankings and explainable AI insights.

---

## 6. Weather Forecast Endpoint

### `GET /api/weather/forecast?district=Thanjavur`
Fetches live microclimate indicators, precipitation probability, and 7-day agricultural forecasts from Open-Meteo.
