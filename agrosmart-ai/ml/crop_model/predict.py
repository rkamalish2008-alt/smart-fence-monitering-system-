"""
AgroSmart AI - Crop Recommendation Inference Service
Loads trained Random Forest / XGBoost models, generates top 5 ranked crop predictions with probabilities,
validates feature ranges, enriches predictions with agronomic profiles, and checks for provisional flags.
"""

import os
import json
import joblib
import numpy as np
import pandas as pd
from typing import List, Dict, Any
from ml.fertilizer_engine.agronomic_data import CROP_AGRONOMIC_PROFILES

class CropPredictor:
    def __init__(self):
        script_dir = os.path.dirname(os.path.abspath(__file__))
        project_root = os.path.abspath(os.path.join(script_dir, "..", ".."))
        models_dir = os.path.join(project_root, "ml", "saved_models")

        rf_path = os.path.join(models_dir, "crop_rf_model.joblib")
        xgb_path = os.path.join(models_dir, "crop_xgb_model.joblib")
        le_path = os.path.join(models_dir, "label_encoder.joblib")

        self.model_version = "v1.2.0"
        self.is_ready = False

        if os.path.exists(rf_path) and os.path.exists(le_path):
            self.rf_model = joblib.load(rf_path)
            self.label_encoder = joblib.load(le_path)
            self.xgb_model = joblib.load(xgb_path) if os.path.exists(xgb_path) else None
            self.classes = list(self.label_encoder.classes_)
            self.is_ready = True
        else:
            print("Warning: Model files not found. Inference service in fallback mode.")
            self.classes = list(CROP_AGRONOMIC_PROFILES.keys())

    def predict(
        self,
        nitrogen: float,
        phosphorus: float,
        potassium: float,
        temperature: float,
        humidity: float,
        ph: float,
        rainfall: float,
        algorithm: str = "random_forest"
    ) -> Dict[str, Any]:
        """
        Runs model inference to rank top 5 crops and generate agronomic explanations.
        """
        # Validate ranges
        is_provisional = False
        provisional_reasons = []

        if ph < 4.0 or ph > 9.5:
            is_provisional = True
            provisional_reasons.append(f"Extreme soil pH ({ph:.1f}) detected outside normal arable spectrum (4.0 - 9.5).")

        if rainfall < 15.0 or rainfall > 450.0:
            is_provisional = True
            provisional_reasons.append(f"Rainfall ({rainfall:.1f} mm) is atypical for standard seasonal cycles.")

        if temperature < 5.0 or temperature > 48.0:
            is_provisional = True
            provisional_reasons.append(f"Temperature ({temperature:.1f} °C) is outside typical agricultural growing windows.")

        input_data = pd.DataFrame([{
            'N': float(nitrogen),
            'P': float(phosphorus),
            'K': float(potassium),
            'temperature': float(temperature),
            'humidity': float(humidity),
            'ph': float(ph),
            'rainfall': float(rainfall)
        }])

        model = self.rf_model if (algorithm == "random_forest" or not self.xgb_model) else self.xgb_model

        # Model Inference
        probabilities = model.predict_proba(input_data)[0]
        top_indices = np.argsort(probabilities)[::-1][:5]

        # Check model confidence
        top_prob = float(probabilities[top_indices[0]])
        if top_prob < 0.25:
            is_provisional = True
            provisional_reasons.append("Model confidence is below threshold (<25%) due to conflicting environmental parameters.")

        recommendations = []
        for rank, idx in enumerate(top_indices, 1):
            crop_key = self.classes[idx]
            raw_prob = float(probabilities[idx])
            confidence_pct = round(raw_prob * 100, 1)

            # Retrieve profile metadata
            profile = CROP_AGRONOMIC_PROFILES.get(crop_key, {})
            crop_display_name = profile.get("name", crop_key.capitalize())
            crop_tamil_name = profile.get("tamil_name", crop_key)
            category = profile.get("category", "General Crop")
            tamil_category = profile.get("tamil_category", "பயிர்")

            # Explanation logic
            explanation_en = (
                f"{crop_display_name} is ranked #{rank} with {confidence_pct}% suitability confidence. "
                f"Your soil's NPK ({nitrogen:.0f}:{phosphorus:.0f}:{potassium:.0f}) and environmental conditions "
                f"(Temp: {temperature:.1f}°C, Rainfall: {rainfall:.0f}mm, pH: {ph:.1f}) closely match the physiological "
                f"requirements for optimal yield."
            )
            explanation_ta = (
                f"{crop_tamil_name} {confidence_pct}% பொருத்தம் பெற்று #{rank}-வது இடத்தில் உள்ளது. "
                f"உங்கள் நிலத்தின் தழை-மணி-சாம்பல் சத்து ({nitrogen:.0f}:{phosphorus:.0f}:{potassium:.0f}), "
                f"வெப்பநிலை ({temperature:.1f}°C), மழை அளவு ({rainfall:.0f} மி.மீ) மற்றும் மண் கார-அமிலத்தன்மை ({ph:.1f}) "
                f"இப்பயிரின் சிறந்த விளைச்சலுக்குப் பெரிதும் ஒத்துப் போகிறது."
            )

            recommendations.append({
                "rank": rank,
                "crop_id": crop_key,
                "crop_name": crop_display_name,
                "tamil_name": crop_tamil_name,
                "category": category,
                "tamil_category": tamil_category,
                "confidence_percentage": confidence_pct,
                "raw_probability": raw_prob,
                "image_url": profile.get("image_url", "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600"),
                "ideal_ph_range": profile.get("ideal_ph_range", [6.0, 7.5]),
                "ideal_temp_range": profile.get("ideal_temp_range", [20.0, 32.0]),
                "ideal_rainfall_range": profile.get("ideal_rainfall_range", [60.0, 150.0]),
                "growing_season": profile.get("growing_season", "Kharif / Rabi"),
                "tamil_season": profile.get("tamil_season", "காரிஃப் / ராபி"),
                "soil_types": profile.get("soil_types", ["Loamy soil"]),
                "cultivation_considerations": profile.get("cultivation_considerations", "Maintain proper drainage and weed management."),
                "tamil_considerations": profile.get("tamil_considerations", "சரியான வடிகால் மற்றும் களை மேலாண்மையை உறுதி செய்யவும்."),
                "explanation_en": explanation_en,
                "explanation_ta": explanation_ta
            })

        return {
            "model_used": algorithm,
            "model_version": self.model_version,
            "is_provisional": is_provisional,
            "provisional_reasons": provisional_reasons,
            "inputs": {
                "N": nitrogen,
                "P": phosphorus,
                "K": potassium,
                "temperature": temperature,
                "humidity": humidity,
                "ph": ph,
                "rainfall": rainfall
            },
            "recommendations": recommendations
        }

# Global singleton predictor instance
crop_predictor = CropPredictor()
