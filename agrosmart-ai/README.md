# 🌾 AgroSmart AI
### AI-Powered Crop Suitability, Soil Health Analysis and Smart Fertilizer Recommendation Platform

> **"Smart Farming Starts with Smart Decisions."**

AgroSmart AI is a modern, responsive, and functional agricultural decision-support platform designed to empower farmers, agronomists, and agricultural researchers. Grounded in **ICAR (Indian Council of Agricultural Research)** and **TNAU (Tamil Nadu Agricultural University)** standards alongside the **Indian National Soil Health Card (SHC)** guidelines, AgroSmart AI combines Machine Learning with domain agronomy to deliver actionable crop choices, soil diagnostics, and verified fertilizer schedules.

---

## 🌟 Key Functional Modules

1. **AI Crop Recommendation Engine**:
   - Evaluates soil N-P-K, pH, temperature, humidity, and rainfall.
   - Dual-model machine learning architecture (**Random Forest 99.55% accuracy** and **XGBoost 99.09% accuracy**).
   - Generates top 5 ranked crops with probability confidence scores, seasonal guidelines, soil suitability, and cultivation advisories.
   - Outlier detection flags provisional recommendations when conditions are near critical thresholds.

2. **Precision Fertilizer Recommendation Engine**:
   - Hybrid nutrient deficit calculator based on soil test results, target crop uptake, and land area (acres/hectares).
   - Prescribes exact commercial fertilizers (**Urea, DAP, MOP, SSP**) with 45kg/50kg bag counts.
   - Stage-wise application schedule (**Basal, Tillering/Vegetative, Panicle/Flowering**).
   - Scaled **Organic Manures** (Vermicompost, FYM, Neem Cake, Panchagavya) and **Biofertilizers** (Azospirillum, PSB, KSB, Trichoderma viride).
   - Soil reaction corrective amendments (**Agricultural Gypsum** for alkali soils, **Limestone/Dolomite** for acid soils).

3. **Soil Health Diagnostic Scorecard**:
   - Comprehensive assessment of Available Nitrogen, Phosphorus, Potassium, Soil pH Reaction, Organic Carbon (% SOC), and Moisture.
   - Computes overall **Soil Health Index (0 - 100)** with fertility grades (Excellent, Good, Moderate, Poor).
   - Interactive Radar and Bar charts visualizing nutrient balance.
   - Field-specific agronomic improvement and remediation suggestions.

4. **What-If Field Condition Simulator**:
   - Interactive dual sliders allowing farmers to simulate changing rainfall, temperature, pH, or fertilizer levels.
   - Instant delta calculation showing how rankings shift (e.g. drought scenarios promoting pulses over paddy).
   - Explainable AI insights detailing the physiological rationale behind ranking changes.

5. **Weather-Driven Agricultural Advisory**:
   - Live integration with the **Open-Meteo API** (free, reliable, zero key required).
   - Microclimate tracking and 7-day agricultural forecasts across major farming districts.
   - Contextual farming advisories: rain runoff warnings, heat stress mitigation, spray feasibility checks, and fungal disease alerts.

6. **Complete Bilingual Support (English & தமிழ்)**:
   - Instant toggle between **English** and **தமிழ் (Tamil)** across all pages, forms, crop names, nutrient descriptions, fertilizer guidance, and alerts.
   - Persistent language selection in local storage and user database profile.

7. **Exportable PDF Reports**:
   - Generates branded, printable, client-side PDF diagnostic reports with soil scorecards, crop choices, and stage-wise fertilizer plans.

8. **Mobile Application (React Native & Expo)**:
   - Companion cross-platform mobile application sharing the same REST API, auth system, and bilingual features.

---

## 🏗️ Project Architecture

```
agrosmart-ai/
├── backend/
│   └── app/
│       ├── database/        # SQLAlchemy engine & SQLite/Postgres connection
│       ├── models/          # User, Field, SoilTest, CropRec, FertilizerRec, Simulation, Report
│       ├── routes/          # auth, field, soil, crop, fertilizer, simulation, weather, report
│       ├── schemas/         # Pydantic v2 validation payloads
│       ├── services/        # Cryptography, JWT auth, Open-Meteo weather client
│       └── main.py          # FastAPI application & SPA static server
├── ml/
│   ├── datasets/            # Kaggle Crop Recommendation dataset (2,200 trials)
│   ├── crop_model/          # Training & inference pipelines (RF & XGBoost)
│   ├── fertilizer_engine/   # Agronomic knowledge base & deficit calculations
│   ├── soil_analysis/       # Indian Soil Health Card benchmark scoring
│   ├── what_if/             # Sensitivity & scenario simulator
│   └── saved_models/        # Trained .joblib models & evaluation metrics
├── web/
│   ├── src/
│   │   ├── components/      # Navbar, Footer
│   │   ├── context/         # Bilingual LanguageContext (en / ta)
│   │   ├── locales/         # Complete English & Tamil dictionary
│   │   ├── pages/           # Landing, Dashboard, Field, Crop, Fertilizer, Soil, What-If, Weather, Reports
│   │   ├── services/        # HTTP API client with resilient fallbacks
│   │   └── App.tsx          # Dynamic full-stack view orchestration
│   ├── index.html
│   ├── tailwind.config.js   # Forest Green (#166534), Light Green (#DCFCE7), Yellow (#EAB308)
│   └── vite.config.ts
├── mobile/
│   ├── App.tsx              # React Native Expo application
│   ├── package.json
│   └── app.json
├── docs/                    # API docs, Model training reports, Deployment guides
├── .env.example
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Python 3.10+** (tested on 3.10, 3.11, 3.12, 3.14)
- **Node.js v18+** & **pnpm** (or npm)

### 2. Run Backend API Server
```powershell
# Navigate to project root
cd d:\Testing\agrosmart-ai

# Start the FastAPI server
python -m uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload
```
The backend will automatically:
- Create database tables in SQLite (`agrosmart.db`).
- Load trained Random Forest and XGBoost models.
- Serve interactive Swagger API docs at: **`http://localhost:8000/docs`**.
- Serve the unified full-stack React application at: **`http://localhost:8000/`**.

### 3. Run Web Client in Dev Mode (Optional)
```powershell
cd d:\Testing\agrosmart-ai\web
pnpm dev
```
Open **`http://localhost:5173`** in your browser.

### 4. Run Mobile App with Expo (Optional)
```powershell
cd d:\Testing\agrosmart-ai\mobile
npx expo start
```
Scan the QR code with the Expo Go app on Android or iOS.

---

## 🧪 Retraining Machine Learning Models

To retrain and evaluate both Random Forest and XGBoost models:
```powershell
python d:\Testing\agrosmart-ai\ml\crop_model\train.py
```
Evaluation metrics and confusion matrix will be saved to `ml/saved_models/model_comparison.json`.

---

## 🛡️ License & Acknowledgements
- **ICAR** (Indian Council of Agricultural Research) & **TNAU** (Tamil Nadu Agricultural University) for agronomic nutrient uptake standards.
- **Open-Meteo** for free open-access meteorological data.
- **Ministry of Agriculture & Farmers Welfare, Govt of India** for Soil Health Card (SHC) benchmarks.
