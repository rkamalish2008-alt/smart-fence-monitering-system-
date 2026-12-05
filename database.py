"""
AgriShield IoT & AI Smart Electric Fence - Database Layer (SQLite)
Provides persistent storage for system status, security logs, mobile authentication,
camera intrusion detections, and captured snapshots.
"""

import sqlite3
import os
from datetime import datetime
from typing import Dict, List, Any, Optional

DB_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "agri_fence.db")

def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_FILE, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initializes tables and default data if not already present."""
    conn = get_connection()
    cursor = conn.cursor()

    # 1. System Status Table (Single row with id=1)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS system_status (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        voltage REAL DEFAULT 5.2,
        breaker_open INTEGER DEFAULT 0,
        sound_enabled INTEGER DEFAULT 1,
        fence_status TEXT DEFAULT 'ACTIVE',
        touch_object TEXT DEFAULT NULL,
        risk_level TEXT DEFAULT 'LOW',
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 2. Security Notification & Telemetry Logs
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS security_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp TEXT NOT NULL,
        category TEXT NOT NULL,
        details TEXT NOT NULL,
        recipient TEXT NOT NULL,
        status TEXT NOT NULL,
        tag_class TEXT DEFAULT 'tag-normal',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 3. Mobile Authentication & Control Profile
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS mobile_auth (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        phone TEXT DEFAULT '7305947022',
        owner_name TEXT DEFAULT 'Kamalish R',
        role TEXT DEFAULT 'Primary Farm Owner',
        is_logged_in INTEGER DEFAULT 1,
        last_login TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 4. Camera Intrusion Detections (Human & Animal)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS camera_detections (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp TEXT NOT NULL,
        camera_channel TEXT NOT NULL,
        target_type TEXT NOT NULL,
        confidence TEXT NOT NULL,
        motion_intensity INTEGER DEFAULT 0,
        zone TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # 5. Camera Photo Snapshots
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS camera_snapshots (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        camera_channel TEXT NOT NULL,
        image_data TEXT NOT NULL,
        timestamp TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    conn.commit()

    # Seed default initial data if tables are fresh
    cursor.execute("SELECT COUNT(*) FROM system_status WHERE id = 1")
    if cursor.fetchone()[0] == 0:
        cursor.execute("""
        INSERT INTO system_status (id, voltage, breaker_open, sound_enabled, fence_status, touch_object, risk_level)
        VALUES (1, 5.2, 0, 1, 'ACTIVE', NULL, 'LOW');
        """)

    cursor.execute("SELECT COUNT(*) FROM mobile_auth WHERE id = 1")
    if cursor.fetchone()[0] == 0:
        cursor.execute("""
        INSERT INTO mobile_auth (id, phone, owner_name, role, is_logged_in)
        VALUES (1, '7305947022', 'Kamalish R', 'Primary Farm Owner', 1);
        """)

    cursor.execute("SELECT COUNT(*) FROM security_logs")
    if cursor.fetchone()[0] == 0:
        now_str = datetime.now().strftime("%I:%M:%S %p")
        initial_logs = [
            (now_str, "System Sync", "AgriShield Perimeter Grid Online. Authorized Mobile: +91 73059 47022 (Kamalish R).", "📲 +91 73059 47022", "Dispatched 📡", "tag-normal"),
            (now_str, "Database Online", "SQLite Database initialized. Tables created for logs, telemetry, and camera events.", "🗄️ SQLite Engine", "Connected 📡", "tag-normal"),
            (now_str, "Energizer Status", "Pulse cycle verified at 1.2 Hz (Standard Agricultural Compliance).", "⚡ Master Controller", "Dispatched 📡", "tag-normal")
        ]
        cursor.executemany("""
        INSERT INTO security_logs (timestamp, category, details, recipient, status, tag_class)
        VALUES (?, ?, ?, ?, ?, ?);
        """, initial_logs)

    conn.commit()
    conn.close()

# --- System Status Operations ---
def get_system_status() -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM system_status WHERE id = 1")
    row = cursor.fetchone()
    conn.close()
    if row:
        return dict(row)
    return {
        "voltage": 5.2,
        "breaker_open": 0,
        "sound_enabled": 1,
        "fence_status": "ACTIVE",
        "touch_object": None,
        "risk_level": "LOW"
    }

def update_system_status(
    voltage: Optional[float] = None,
    breaker_open: Optional[int] = None,
    sound_enabled: Optional[int] = None,
    fence_status: Optional[str] = None,
    touch_object: Optional[str] = None,
    risk_level: Optional[str] = None
) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()

    current = get_system_status()
    new_v = voltage if voltage is not None else current["voltage"]
    new_b = breaker_open if breaker_open is not None else current["breaker_open"]
    new_s = sound_enabled if sound_enabled is not None else current["sound_enabled"]
    new_f = fence_status if fence_status is not None else current["fence_status"]
    new_t = touch_object if touch_object is not None else current["touch_object"]
    new_r = risk_level if risk_level is not None else current["risk_level"]

    cursor.execute("""
    UPDATE system_status
    SET voltage = ?, breaker_open = ?, sound_enabled = ?, fence_status = ?,
        touch_object = ?, risk_level = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = 1;
    """, (new_v, new_b, new_s, new_f, new_t, new_r))

    conn.commit()
    conn.close()
    return get_system_status()

# --- Security Logs Operations ---
def get_logs(limit: int = 50) -> List[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM security_logs ORDER BY id DESC LIMIT ?", (limit,))
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]

def add_log(
    timestamp: str,
    category: str,
    details: str,
    recipient: str,
    status: str,
    tag_class: str = "tag-normal"
) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    INSERT INTO security_logs (timestamp, category, details, recipient, status, tag_class)
    VALUES (?, ?, ?, ?, ?, ?);
    """, (timestamp, category, details, recipient, status, tag_class))
    new_id = cursor.lastrowid
    conn.commit()

    cursor.execute("SELECT * FROM security_logs WHERE id = ?", (new_id,))
    row = cursor.fetchone()
    conn.close()
    return dict(row)

def clear_logs() -> bool:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM security_logs;")
    conn.commit()
    conn.close()
    return True

# --- Mobile Authentication Operations ---
def get_mobile_auth() -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM mobile_auth WHERE id = 1")
    row = cursor.fetchone()
    conn.close()
    if row:
        return dict(row)
    return {
        "phone": "7305947022",
        "owner_name": "Kamalish R",
        "role": "Primary Farm Owner",
        "is_logged_in": 1
    }

def set_mobile_auth(phone: str, owner_name: str, role: str, is_logged_in: int = 1) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    UPDATE mobile_auth
    SET phone = ?, owner_name = ?, role = ?, is_logged_in = ?, last_login = CURRENT_TIMESTAMP
    WHERE id = 1;
    """, (phone, owner_name, role, is_logged_in))
    conn.commit()
    conn.close()
    return get_mobile_auth()

def disconnect_mobile_auth() -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    UPDATE mobile_auth
    SET is_logged_in = 0
    WHERE id = 1;
    """)
    conn.commit()
    conn.close()
    return get_mobile_auth()

# --- Camera Intrusion Detection Operations ---
def record_camera_detection(
    timestamp: str,
    camera_channel: str,
    target_type: str,
    confidence: str,
    motion_intensity: int = 0,
    zone: str = ""
) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    INSERT INTO camera_detections (timestamp, camera_channel, target_type, confidence, motion_intensity, zone)
    VALUES (?, ?, ?, ?, ?, ?);
    """, (timestamp, camera_channel, target_type, confidence, motion_intensity, zone))
    new_id = cursor.lastrowid
    conn.commit()

    cursor.execute("SELECT * FROM camera_detections WHERE id = ?", (new_id,))
    row = cursor.fetchone()
    conn.close()
    return dict(row)

def get_camera_detections(limit: int = 20) -> List[Dict[str, Any]]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM camera_detections ORDER BY id DESC LIMIT ?", (limit,))
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]

# --- Camera Snapshot Operations ---
def save_camera_snapshot(camera_channel: str, image_data: str, timestamp: str) -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
    INSERT INTO camera_snapshots (camera_channel, image_data, timestamp)
    VALUES (?, ?, ?);
    """, (camera_channel, image_data, timestamp))
    new_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return {"id": new_id, "camera_channel": camera_channel, "timestamp": timestamp}

def get_db_stats() -> Dict[str, Any]:
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) FROM security_logs")
    log_count = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM camera_detections")
    detection_count = cursor.fetchone()[0]
    cursor.execute("SELECT COUNT(*) FROM camera_snapshots")
    snapshot_count = cursor.fetchone()[0]
    conn.close()

    db_size = os.path.getsize(DB_FILE) if os.path.exists(DB_FILE) else 0

    return {
        "database_file": DB_FILE,
        "database_size_bytes": db_size,
        "database_size_kb": round(db_size / 1024, 2),
        "tables": {
            "system_status": 1,
            "security_logs": log_count,
            "mobile_auth": 1,
            "camera_detections": detection_count,
            "camera_snapshots": snapshot_count
        },
        "logs_count": log_count,
        "camera_detections_count": detection_count,
        "camera_snapshots_count": snapshot_count,
        "engine": "SQLite 3",
        "status": "Healthy & Online"
    }

# Initialize on module import
init_db()
