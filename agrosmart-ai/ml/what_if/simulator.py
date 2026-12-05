"""
AgroSmart AI - What-If Field Condition Simulation Engine
Enables farmers to adjust environmental and soil parameters via interactive controls,
computing delta impacts on crop suitability rankings and providing explainable agronomic insights.
"""

from typing import Dict, Any, List
from ml.crop_model.predict import crop_predictor

def run_simulation(
    baseline_inputs: Dict[str, float],
    simulated_inputs: Dict[str, float]
) -> Dict[str, Any]:
    """
    Compares baseline field conditions with simulated conditions,
    calculating ranking shifts, delta changes, and agronomic impact explanations.
    """
    # 1. Predict baseline
    baseline_result = crop_predictor.predict(
        nitrogen=baseline_inputs.get("N", 80.0),
        phosphorus=baseline_inputs.get("P", 40.0),
        potassium=baseline_inputs.get("K", 40.0),
        temperature=baseline_inputs.get("temperature", 25.0),
        humidity=baseline_inputs.get("humidity", 70.0),
        ph=baseline_inputs.get("ph", 6.5),
        rainfall=baseline_inputs.get("rainfall", 100.0)
    )

    # 2. Predict simulated
    simulated_result = crop_predictor.predict(
        nitrogen=simulated_inputs.get("N", 80.0),
        phosphorus=simulated_inputs.get("P", 40.0),
        potassium=simulated_inputs.get("K", 40.0),
        temperature=simulated_inputs.get("temperature", 25.0),
        humidity=simulated_inputs.get("humidity", 70.0),
        ph=simulated_inputs.get("ph", 6.5),
        rainfall=simulated_inputs.get("rainfall", 100.0)
    )

    # 3. Calculate Deltas
    deltas = {
        "N": round(simulated_inputs.get("N", 0) - baseline_inputs.get("N", 0), 1),
        "P": round(simulated_inputs.get("P", 0) - baseline_inputs.get("P", 0), 1),
        "K": round(simulated_inputs.get("K", 0) - baseline_inputs.get("K", 0), 1),
        "ph": round(simulated_inputs.get("ph", 0) - baseline_inputs.get("ph", 0), 2),
        "rainfall": round(simulated_inputs.get("rainfall", 0) - baseline_inputs.get("rainfall", 0), 1),
        "temperature": round(simulated_inputs.get("temperature", 0) - baseline_inputs.get("temperature", 0), 1),
        "humidity": round(simulated_inputs.get("humidity", 0) - baseline_inputs.get("humidity", 0), 1),
    }

    # 4. Map baseline and simulated crops
    baseline_map = {c["crop_id"]: c for c in baseline_result["recommendations"]}
    simulated_map = {c["crop_id"]: c for c in simulated_result["recommendations"]}

    comparison_items = []
    # Combine top crops from both sets
    all_crop_keys = list(dict.fromkeys(
        [c["crop_id"] for c in baseline_result["recommendations"]] +
        [c["crop_id"] for c in simulated_result["recommendations"]]
    ))

    for crop_id in all_crop_keys:
        b_crop = baseline_map.get(crop_id)
        s_crop = simulated_map.get(crop_id)

        b_rank = b_crop["rank"] if b_crop else ">5"
        s_rank = s_crop["rank"] if s_crop else ">5"

        b_conf = b_crop["confidence_percentage"] if b_crop else 0.0
        s_conf = s_crop["confidence_percentage"] if s_crop else 0.0
        conf_delta = round(s_conf - b_conf, 1)

        name = s_crop["crop_name"] if s_crop else (b_crop["crop_name"] if b_crop else crop_id)
        tamil_name = s_crop["tamil_name"] if s_crop else (b_crop["tamil_name"] if b_crop else crop_id)

        comparison_items.append({
            "crop_id": crop_id,
            "crop_name": name,
            "tamil_name": tamil_name,
            "baseline_rank": b_rank,
            "simulated_rank": s_rank,
            "baseline_confidence": b_conf,
            "simulated_confidence": s_conf,
            "confidence_delta": conf_delta,
            "status": "IMPROVED" if conf_delta > 0 else ("DECLINED" if conf_delta < 0 else "UNCHANGED")
        })

    # Sort by simulated confidence
    comparison_items.sort(key=lambda x: x["simulated_confidence"], reverse=True)

    # 5. Agronomic Explanation Insights
    insights_en = []
    insights_ta = []

    if abs(deltas["rainfall"]) >= 30:
        if deltas["rainfall"] > 0:
            insights_en.append(
                f"Rainfall increase (+{deltas['rainfall']} mm) promotes higher moisture and wetland crops like Rice, Jute, and Coconut."
            )
            insights_ta.append(
                f"மழை அளவு அதிகரிப்பு (+{deltas['rainfall']} மி.மீ) நெல், சணல் போன்ற அதிக நீர் தேவைப்படும் பயிர்களின் பொருத்தத்தை உயர்த்துகிறது."
            )
        else:
            insights_en.append(
                f"Rainfall decrease ({deltas['rainfall']} mm) restricts water availability, reducing suitability for high-water crops and favoring drought-hardy pulses/millets."
            )
            insights_ta.append(
                f"மழை அளவு குறைவு ({deltas['rainfall']} மி.மீ) நீர் வசதியைக் குறைத்து, வறட்சியைத் தாங்கும் பயறு வகைகளை முன்னிலைப்படுத்துகிறது."
            )

    if abs(deltas["ph"]) >= 0.8:
        if deltas["ph"] > 0:
            insights_en.append(
                f"pH increase (+{deltas['ph']}) moves soil towards alkaline reaction, favouring crops like Cotton and Pomegranate while reducing acid-loving crops."
            )
            insights_ta.append(
                f"pH உயர்வு (+{deltas['ph']}) மண்ணைக் காரத்தன்மைக்குத் தள்ளுகிறது; இது பருத்தி மற்றும் மாதுளைக்குப் பொருத்தமாக அமையும்."
            )
        else:
            insights_en.append(
                f"pH decrease ({deltas['ph']}) increases soil acidity, potentially unlocking Micronutrients but restricting phosphorus availability."
            )
            insights_ta.append(
                f"pH குறைவு ({deltas['ph']}) மண்ணின் அமிலத்தன்மையை அதிகரிக்கிறது."
            )

    if abs(deltas["N"]) >= 30:
        insights_en.append(
            f"Nitrogen shift ({deltas['N']:+} kg/ha) alters vegetative canopy potential, directly adjusting cereal ranking."
        )
        insights_ta.append(
            f"தழைச்சத்து மாற்றம் ({deltas['N']:+} கிலோ/எக்டர்) தானியப் பயிர்களின் தரவரிசையை மாற்றுகிறது."
        )

    if not insights_en:
        insights_en.append("Simulated condition changes are minor; crop suitability ranking remains largely consistent.")
        insights_ta.append("வடிவமைக்கப்பட்ட மாற்றங்கள் மிகக் குறைவானவை; பயிர்களின் பொருத்தத்தில் பெரிய மாறுதல் இல்லை.")

    return {
        "baseline_inputs": baseline_inputs,
        "simulated_inputs": simulated_inputs,
        "deltas": deltas,
        "comparison": comparison_items[:6],
        "top_baseline_crop": baseline_result["recommendations"][0]["crop_name"],
        "top_simulated_crop": simulated_result["recommendations"][0]["crop_name"],
        "insights_en": insights_en,
        "insights_ta": insights_ta,
        "disclaimer_en": "Simulations are projected estimates based on algorithmic decision boundaries and do not guarantee yield outcomes.",
        "disclaimer_ta": "இவை கணிப்பொறி மாதிரியின் மாதிரி கணிப்புகள் மட்டுமே; உண்மையான விளைச்சலுக்கு உள்ளூர் கள நிலைமைகள் அவசியம்."
    }
