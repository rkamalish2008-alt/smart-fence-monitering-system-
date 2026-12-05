"""
AgroSmart AI - Hybrid Fertilizer Recommendation Engine
Integrates agronomic nutrient balance methods with Indian Soil Health Card benchmarks and ICAR/TNAU standards.
Calculates nutrient deficits and derives exact commercial, organic, and biofertilizer quantities.
"""

from typing import Dict, Any, List
import math
from ml.fertilizer_engine.agronomic_data import (
    CROP_AGRONOMIC_PROFILES,
    COMMERCIAL_FERTILIZERS,
    ORGANIC_ALTERNATIVES,
    BIOFERTILIZERS
)
from ml.soil_analysis.soil_health_standards import analyze_soil

def generate_fertilizer_recommendation(
    crop_name: str,
    soil_n: float,
    soil_p: float,
    soil_k: float,
    soil_ph: float,
    organic_carbon: float = 0.60,
    moisture: float = 35.0,
    land_area: float = 1.0,
    area_unit: str = "acre",
    growth_stage: str = "all_stages",
    soil_type: str = "Loamy soil",
    farming_type: str = "Integrated"
) -> Dict[str, Any]:
    """
    Computes exact fertilizer schedule, doses, organic alternatives and safety guidelines.
    """
    normalized_crop = crop_name.strip().lower().replace(" ", "").replace("-", "")
    
    # Lookup crop profile with fuzzy fallback
    crop_profile = None
    for k, v in CROP_AGRONOMIC_PROFILES.items():
        if k == normalized_crop or k in normalized_crop or normalized_crop in k:
            crop_profile = v
            break
            
    if not crop_profile:
        # Fallback to standard cereal/loam profile
        crop_profile = CROP_AGRONOMIC_PROFILES["maize"]

    # Soil health evaluation
    soil_health = analyze_soil(
        nitrogen=soil_n,
        phosphorus=soil_p,
        potassium=soil_k,
        ph=soil_ph,
        organic_carbon=organic_carbon,
        moisture=moisture,
        soil_type=soil_type,
        unit="kg/acre" if area_unit.lower() in ["acre", "acres"] else "kg/ha"
    )

    is_acre = area_unit.lower() in ["acre", "acres"]
    target_npk = (
        crop_profile["npk_target_kg_acre"]
        if is_acre
        else crop_profile["npk_target_kg_ha"]
    )

    # Agronomic Adjustment Factors based on Soil Test Status:
    # If soil status is LOW: apply 100% - 110% recommended dose
    # If MEDIUM/OPTIMUM: apply 100%
    # If HIGH: decrease chemical dose by 25% to prevent waste and runoff
    statuses = soil_health["parameter_statuses"]

    n_adj = 1.10 if statuses.get("nitrogen") == "LOW" else (0.75 if statuses.get("nitrogen") == "HIGH" else 1.0)
    p_adj = 1.10 if statuses.get("phosphorus") == "LOW" else (0.65 if statuses.get("phosphorus") == "HIGH" else 1.0)
    k_adj = 1.10 if statuses.get("potassium") == "LOW" else (0.70 if statuses.get("potassium") == "HIGH" else 1.0)

    # Net nutrient required per unit area * land_area
    total_n_req = round(target_npk["N"] * n_adj * land_area, 1)
    total_p_req = round(target_npk["P"] * p_adj * land_area, 1)
    total_k_req = round(target_npk["K"] * k_adj * land_area, 1)

    # Chemical Fertilizer Split Calculation
    # 1. Supply Phosphorus via DAP (18% N, 46% P2O5)
    # DAP kg = total_p_req / 0.46
    dap_kg = round(total_p_req / 0.46, 1) if total_p_req > 0 else 0.0
    n_supplied_by_dap = dap_kg * 0.18

    # 2. Remaining N supplied by Urea (46% N)
    remaining_n = max(0.0, total_n_req - n_supplied_by_dap)
    urea_kg = round(remaining_n / 0.46, 1) if remaining_n > 0 else 0.0

    # 3. Supply Potassium via MOP (60% K2O)
    mop_kg = round(total_k_req / 0.60, 1) if total_k_req > 0 else 0.0

    # Bag calculations (Urea 45kg bag; DAP 50kg bag; MOP 50kg bag)
    urea_bags = round(urea_kg / 45.0, 1)
    dap_bags = round(dap_kg / 50.0, 1)
    mop_bags = round(mop_kg / 50.0, 1)

    # Growth Stage Schedules
    stages = [
        {
            "stage_name": "Basal / Sowing",
            "tamil_stage_name": "அடி உரம் (விதைப்பு/நடவு தருணம்)",
            "timing": "Apply at the time of final field preparation or before sowing",
            "tamil_timing": "கடைசி உழவின் போது அல்லது விதைப்பதற்கு முன்",
            "fertilizers": [
                {
                    "name": "Di-Ammonium Phosphate (DAP)",
                    "tamil_name": "டி.ஏ.பி (DAP)",
                    "quantity": f"{dap_kg} kg (~{dap_bags} bags)",
                    "tamil_quantity": f"{dap_kg} கிலோ (~{dap_bags} மூட்டை)",
                    "reason": f"Supplies full basal phosphorus ({total_p_req} kg P2O5) and starter nitrogen for rapid seedling root establishment.",
                    "tamil_reason": f"வேர் வளர்ச்சிக்கும் தொடக்க கால ஊட்டத்திற்கும் முழு மணிச்சத்தை ({total_p_req} கிலோ) அளிக்கிறது."
                },
                {
                    "name": "Muriate of Potash (MOP)",
                    "tamil_name": "பொட்டாஷ் (MOP)",
                    "quantity": f"{round(mop_kg * 0.5, 1)} kg (50% basal)",
                    "tamil_quantity": f"{round(mop_kg * 0.5, 1)} கிலோ (50% அடி உரம்)",
                    "reason": "Provides early cell-wall strengthening and seedling disease hardiness.",
                    "tamil_reason": "நாற்றின் தண்டு வலிமை மற்றும் ஆரம்ப கால நோய் எதிர்ப்புத்திறனை அளிக்கிறது."
                },
                {
                    "name": "Urea",
                    "tamil_name": "யூரியா",
                    "quantity": f"{round(urea_kg * 0.33, 1)} kg (33% basal)",
                    "tamil_quantity": f"{round(urea_kg * 0.33, 1)} கிலோ (33% அடி உரம்)",
                    "reason": "Supplies initial vegetative starter nitrogen.",
                    "tamil_reason": "ஆரம்பப் பயிர் வளர்ச்சிக்குத் தேவையான தொடக்க தழைச்சத்தை அளிக்கிறது."
                }
            ]
        },
        {
            "stage_name": "Vegetative / Active Tillering",
            "tamil_stage_name": "பயிர் வளர்ச்சி / தூர்கட்டும் பருவம்",
            "timing": "20 - 30 days after sowing/transplanting",
            "tamil_timing": "விதைத்த/நட்ட 20 முதல் 30 நாட்களுக்குப் பின்",
            "fertilizers": [
                {
                    "name": "Urea",
                    "tamil_name": "யூரியா",
                    "quantity": f"{round(urea_kg * 0.33, 1)} kg (33% top dressing)",
                    "tamil_quantity": f"{round(urea_kg * 0.33, 1)} கிலோ (33% மேலுரம்)",
                    "reason": "Boosts canopy chlorophyll content, tillering, and shoot elongation.",
                    "tamil_reason": "பயிரின் தூர் எண்ணிக்கை, பச்சையம் மற்றும் தண்டு வளர்ச்சியை ஊக்குவிக்கிறது."
                }
            ]
        },
        {
            "stage_name": "Panicle Initiation / Flowering / Grain Setting",
            "tamil_stage_name": "கதிர் உருவாகும் / பூக்கும் / காய் பிடிக்கும் பருவம்",
            "timing": "45 - 60 days after sowing or at floral primordium initiation",
            "tamil_timing": "விதைத்த 45 முதல் 60 நாட்களுக்குப் பின் அல்லது பூ மொட்டு தோன்றும் தருணம்",
            "fertilizers": [
                {
                    "name": "Urea",
                    "tamil_name": "யூரியா",
                    "quantity": f"{round(urea_kg * 0.34, 1)} kg (remaining 34%)",
                    "tamil_quantity": f"{round(urea_kg * 0.34, 1)} கிலோ (மீதமுள்ள 34%)",
                    "reason": "Sustains upper flag leaf photosynthesis during grain and fruit development.",
                    "tamil_reason": "கொடி இலை பச்சையத்தைத் தக்கவைத்து மணி திரள்வதைத் தூண்டுகிறது."
                },
                {
                    "name": "Muriate of Potash (MOP)",
                    "tamil_name": "பொட்டாஷ் (MOP)",
                    "quantity": f"{round(mop_kg * 0.5, 1)} kg (remaining 50%)",
                    "tamil_quantity": f"{round(mop_kg * 0.5, 1)} கிலோ (மீதமுள்ள 50%)",
                    "reason": "Facilitates photosynthate carbohydrate translocation into developing seeds/grains/fruits, maximizing test weight.",
                    "tamil_reason": "மணிகள் மற்றும் காய்களில் சத்துக்கள் திரண்டு எடை கூடவும், தரமான விளைச்சலுக்கும் உதவுகிறது."
                }
            ]
        }
    ]

    # Organic Recommendations Scaled to Land Area
    organic_recs = []
    base_vermi_kg = round(1000 * land_area if is_acre else 2500 * land_area, 0)
    base_fym_kg = round(3500 * land_area if is_acre else 8500 * land_area, 0)
    base_neem_kg = round(100 * land_area if is_acre else 250 * land_area, 0)

    for item in ORGANIC_ALTERNATIVES:
        rec = dict(item)
        if "Vermicompost" in rec["name"]:
            rec["scaled_quantity"] = f"{int(base_vermi_kg)} kg"
            rec["scaled_quantity_ta"] = f"{int(base_vermi_kg)} கிலோ"
        elif "Farmyard" in rec["name"]:
            rec["scaled_quantity"] = f"{int(base_fym_kg)} kg (~{round(base_fym_kg/1000, 1)} tons)"
            rec["scaled_quantity_ta"] = f"{int(base_fym_kg)} கிலோ (~{round(base_fym_kg/1000, 1)} டன்)"
        elif "Neem Cake" in rec["name"]:
            rec["scaled_quantity"] = f"{int(base_neem_kg)} kg"
            rec["scaled_quantity_ta"] = f"{int(base_neem_kg)} கிலோ"
        else:
            rec["scaled_quantity"] = f"{round(3.0 * land_area, 1)} liters formulation"
            rec["scaled_quantity_ta"] = f"{round(3.0 * land_area, 1)} லிட்டர் கரைசல்"
        organic_recs.append(rec)

    # Biofertilizers Scaled
    bio_recs = []
    for bio in BIOFERTILIZERS:
        b = dict(bio)
        scaled_amount = round(2.0 * land_area if is_acre else 5.0 * land_area, 1)
        b["scaled_quantity"] = f"{scaled_amount} kg powder or {round(scaled_amount * 250, 0)} ml liquid culture"
        b["scaled_quantity_ta"] = f"{scaled_amount} கிலோ அல்லது {round(scaled_amount * 250, 0)} மி.லி திரவ உயிரி உரம்"
        bio_recs.append(b)

    # Soil Health Special Amendments
    special_amendments = []
    if soil_ph < 5.5:
        lime_kg = round(600 * land_area if is_acre else 1500 * land_area, 0)
        special_amendments.append({
            "name": "Agricultural Dolomite / Lime (CaCO3)",
            "tamil_name": "விவசாய சுண்ணாம்பு / டோலமைட்",
            "quantity": f"{int(lime_kg)} kg",
            "tamil_quantity": f"{int(lime_kg)} கிலோ",
            "reason": f"Corrects severe soil acidity (pH {soil_ph:.1f}) and neutralizes toxic soluble aluminum.",
            "tamil_reason": f"கடும் அமிலத்தன்மையை (pH {soil_ph:.1f}) சமன்செய்து வேர் அழுகலைத் தடுக்கிறது."
        })
    elif soil_ph > 8.2:
        gypsum_kg = round(800 * land_area if is_acre else 2000 * land_area, 0)
        special_amendments.append({
            "name": "Agricultural Gypsum (Calcium Sulphate)",
            "tamil_name": "விவசாய ஜிப்சம்",
            "quantity": f"{int(gypsum_kg)} kg",
            "tamil_quantity": f"{int(gypsum_kg)} கிலோ",
            "reason": f"Displaces toxic exchangeable sodium in alkaline/sodic soil (pH {soil_ph:.1f}) and restores flocculation and water infiltration.",
            "tamil_reason": f"கார மண்ணில் (pH {soil_ph:.1f}) உள்ள சோடியத்தை வெளியேற்றி நீர் ஊடுருவலை எளிதாக்குகிறது."
        })

    return {
        "crop_name": crop_profile["name"],
        "tamil_crop_name": crop_profile["tamil_name"],
        "land_area": land_area,
        "area_unit": area_unit,
        "farming_type": farming_type,
        "soil_health_summary": {
            "overall_index": soil_health["overall_index"],
            "grade": soil_health["health_grade"],
            "grade_ta": soil_health["health_grade_ta"]
        },
        "total_nutrient_requirement": {
            "nitrogen_kg": total_n_req,
            "phosphorus_kg": total_p_req,
            "potassium_kg": total_k_req
        },
        "chemical_fertilizers_summary": {
            "urea_kg": urea_kg,
            "urea_bags": urea_bags,
            "dap_kg": dap_kg,
            "dap_bags": dap_bags,
            "mop_kg": mop_kg,
            "mop_bags": mop_bags
        },
        "growth_stages_schedule": stages,
        "organic_alternatives": organic_recs,
        "biofertilizers": bio_recs,
        "special_amendments": special_amendments,
        "general_precautions_en": [
            "Apply nitrogenous fertilizers only when the soil has adequate moisture to avoid root burn.",
            "Never mix Urea directly with SSP, rock phosphate, or quicklime.",
            "In rainfed situations, apply fertilizers 5-7 cm to the side and 5 cm below the seed furrow.",
            "Do not spray foliar nutrients during intense midday sunlight (spray before 9:00 AM or after 4:00 PM)."
        ],
        "general_precautions_ta": [
            "மண்ணில் போதுமான ஈரம் இருக்கும் போது மட்டுமே உரமிட வேண்டும்.",
            "யூரியாவை சூப்பர் பாஸ்பேட் அல்லது சுண்ணாம்புடன் நேரடியாகக் கலக்கக் கூடாது.",
            "மானியவாரி நிலங்களில் விதையிலிருந்து 5 செ.மீ தள்ளி மண்ணில் புதைத்து இடவும்.",
            "நண்பகல் கடும் வெயில் நேரத்தில் இலைவழி உரம் தெளிப்பதைத் தவிர்க்கவும் (காலை 9 மணிக்குள் அல்லது மாலை 4 மணிக்கு மேல் தெளிக்கவும்)."
        ],
        "recommendation_source": "ICAR - Indian Council of Agricultural Research & TNAU Agronomic Crop Management Guidelines"
    }
