# Smart Electric Fence Monitoring System (AgriShield 🌾⚡3D)

An IoT & AI-powered agricultural perimeter security platform combining a **3D CAD 6-strand fence visualizer**, **AI computer vision camera monitoring (wildlife & human trespass detection)**, **mobile owner authentication & SMS alert routing**, **voice-enabled multilingual AI Assistant (English, Tamil, Hindi)**, and a **FastAPI + SQLite 3** persistent backend.

> **Team Flowers:** Kamalish R, Barath, Hari Prasath, Gowtham

---

## ✨ Key Features

- **⚡ 3D Multi-Strand CAD Fence Visualizer & Web Audio Siren**: Interactive HTML5 canvas 3D simulation of a 2.4 km high-tensile perimeter grid (`4.5 – 6.0 kV` safe baseline, `Warning 1`, `Warning 2`, auto-trip `Danger` shutdown) with simulated object contact tests (tree branch, wild boar, metal rod) and audible siren alarm.
- **🎥 AI Field Cameras & Hardware Webcam Integration**:
  - 4 simulated CCTV perimeter feeds (**North Paddy**, **East Orchard**, **South Gate**, **West Solar Grid**) plus live **Laptop Hardware Webcam** support (`getUserMedia`).
  - Real-time optical frame-differencing **Human Movement Detection** & motion intensity bar (`0–100%`).
  - **Thermal IR** and **Night Vision (NVG)** camera modes, mirror flip, and photo snapshot archiving to SQLite.
- **📱 Mobile Authentication & Alert Routing**: 10-digit farm owner phone login unlocking remote simulation controls, breaker override, and simulated real-time SMS alert toast notifications.
- **🤖 AgriShield AI Assistant**: Natural-language dashboard assistant with speech output and quick commands across **English**, **Tamil (தமிழ்)**, and **Hindi (हिंदी)**.
- **🗄️ FastAPI REST Backend & SQLite 3 Database (`agri_fence.db`)**:
  - Persists fence telemetry (`system_status`), security history (`security_logs`), owner mobile credentials (`mobile_auth`), computer vision events (`camera_detections`), and snapshot frames (`camera_snapshots`).
  - Interactive Swagger API documentation at `/docs` and in-UI Database Inspector modal.

---

## 📁 Project Structure

```text
├── app.py                     # FastAPI server (REST APIs + static frontend serving)
├── database.py                # SQLite 3 schema initialization, seeding & CRUD operations
├── agri_fence.db              # Persistent SQLite database
├── index.html                 # Dashboard UI, modals & hero/hardware showcase
├── style.css                  # Responsive agricultural theme & 3D/camera HUD styling
├── script.js                  # 3D fence engine, CV motion tracking, AI assistant & REST sync
├── requirements.txt           # Python backend dependencies
├── agri_fence_logo.jpg        # Brand artwork
├── images/
│   ├── logo_emblem.jpg        # Header badge emblem
│   ├── hero_smart_fence.jpg   # 16:9 perimeter panorama hero image
│   ├── solar_energizer_station.jpg  # 16:9 solar-hybrid energizer installation
│   └── wildlife_deterrent.jpg # 16:9 infrared CCTV boar detection scene
└── docs/
    └── Smart_Electric_Fence_Team_Flowers-2.pptx  # Team presentation deck
```

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Run the Backend & Frontend Server
```bash
python app.py
```
*(Or specify port `8001` directly via `uvicorn app:app --host 0.0.0.0 --port 8001`)*

### 3. Open in Browser
- **Dashboard UI**: `http://localhost:8001/index.html` (or `http://localhost:8000/index.html` if running on port 8000)
- **Interactive Swagger API Docs**: `http://localhost:8001/docs`

> **Note on Webcam Hardware Access:** Modern browsers require a secure context (`http://localhost:...` or `https://`) for live laptop webcam permissions (`getUserMedia`).

---

## ⚡ REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | System & SQLite database healthcheck |
| `GET` | `/api/db/stats` | Database file size & table record counts |
| `GET` / `POST` | `/api/status` | Read or update fence voltage, breaker, sound, and risk status |
| `GET` / `POST` / `DELETE` | `/api/logs` | Fetch, append, or clear security telemetry logs |
| `GET` | `/api/mobile-auth` | Get active owner mobile credentials |
| `POST` | `/api/mobile-auth/login` | Verify and persist owner 10-digit mobile number |
| `POST` | `/api/mobile-auth/disconnect` | Disconnect mobile and lock remote controls |
| `GET` / `POST` | `/api/camera/detection(s)` | Record or retrieve AI camera detections |
| `POST` | `/api/camera/snapshot` | Save captured snapshot frame into SQLite |
