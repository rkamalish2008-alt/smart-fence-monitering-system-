"""
AgroSmart AI - Soil Health Analysis Engine & Standards
Implements verified benchmarks from Indian Soil Health Card (SHC) guidelines and ICAR protocols.
Provides comprehensive categorization for Macronutrients (N, P, K), Soil Reaction (pH),
Organic Carbon, Moisture, and actionable amendments in English and Tamil.
"""

SOIL_BENCHMARKS = {
    "nitrogen": {
        "unit": "kg/ha",
        "low_threshold": 280.0,
        "high_threshold": 560.0,
        "name": "Available Nitrogen (N)",
        "tamil_name": "தழைச்சத்து (N)",
        "role": "Promotes vegetative growth, dark green foliage, and protein synthesis.",
        "tamil_role": "பயிரின் வளர்ச்சி, பச்சைய உருவாக்கம் மற்றும் புரத உற்பத்திக்கு உதவுகிறது."
    },
    "phosphorus": {
        "unit": "kg/ha",
        "low_threshold": 10.0,
        "high_threshold": 25.0,
        "name": "Available Phosphorus (P)",
        "tamil_name": "மணிச்சத்து (P)",
        "role": "Stimulates root proliferation, early flower initiation, and sturdy stalk formation.",
        "tamil_role": "ஆழமான வேர் வளர்ச்சி, பூக்கும் திறன் மற்றும் தானிய உருவாக்கத்திற்கு இன்றியமையாதது."
    },
    "potassium": {
        "unit": "kg/ha",
        "low_threshold": 110.0,
        "high_threshold": 280.0,
        "name": "Available Potassium (K)",
        "tamil_name": "சாம்பல்ச்சத்து (K)",
        "role": "Regulates stomatal opening, enzyme activation, drought hardiness, and pest resistance.",
        "tamil_role": "வறட்சி தாங்கும் திறன், நோய் எதிர்ப்புச் சக்தி மற்றும் காய், கனிகளின் தரத்தை உயர்த்துகிறது."
    },
    "ph": {
        "unit": "pH scale",
        "strongly_acidic": 5.5,
        "moderately_acidic": 6.5,
        "neutral_max": 7.5,
        "moderately_alkaline": 8.5,
        "name": "Soil Reaction (pH)",
        "tamil_name": "மண் கார-அமிலத்தன்மை (pH)"
    },
    "organic_carbon": {
        "unit": "%",
        "low_threshold": 0.50,
        "high_threshold": 0.75,
        "name": "Soil Organic Carbon (SOC)",
        "tamil_name": "அங்கக கரிமச்சத்து (SOC)"
    }
}

def analyze_soil(
    nitrogen: float,
    phosphorus: float,
    potassium: float,
    ph: float,
    organic_carbon: float = 0.60,
    moisture: float = 35.0,
    soil_type: str = "Loamy soil",
    unit: str = "kg/ha"
) -> dict:
    """
    Evaluates complete soil health profile, scores parameters (0-100),
    identifies deficiencies, and generates agronomic recommendations in English and Tamil.
    """
    # Unit normalization (if input in kg/acre, convert to kg/ha for standard benchmark checks)
    factor = 2.47105 if unit.lower() in ["kg/acre", "acre"] else 1.0
    n_ha = nitrogen * factor
    p_ha = phosphorus * factor
    k_ha = potassium * factor

    scores = {}
    statuses = {}
    recommendations_en = []
    recommendations_ta = []

    # 1. Nitrogen Analysis
    if n_ha < SOIL_BENCHMARKS["nitrogen"]["low_threshold"]:
        statuses["nitrogen"] = "LOW"
        scores["nitrogen"] = max(20, min(65, int((n_ha / 280.0) * 65)))
        recommendations_en.append(
            f"Nitrogen is deficient ({nitrogen:.1f} {unit}). Apply recommended basal dose of Urea, DAP, or 2 tons/acre Vermicompost. Inoculate seeds with Azospirillum / Rhizobium."
        )
        recommendations_ta.append(
            f"தழைச்சத்து குறைவாக உள்ளது ({nitrogen:.1f} {unit}). யூரியா, டிஏபி அல்லது எக்கருக்கு 2 டன் மண்புழு உரம் இடவும். அசோஸ்பைரில்லம் அல்லது ரைசோபியம் உயிரி உரத்தைப் பயன்படுத்தவும்."
        )
    elif n_ha <= SOIL_BENCHMARKS["nitrogen"]["high_threshold"]:
        statuses["nitrogen"] = "OPTIMUM"
        scores["nitrogen"] = 90
    else:
        statuses["nitrogen"] = "HIGH"
        scores["nitrogen"] = 75
        recommendations_en.append(
            "Nitrogen level is high. Reduce chemical nitrogen top-dressing to prevent excessive vegetative growth, lodging, and heightened sucking pest attacks."
        )
        recommendations_ta.append(
            "தழைச்சத்து அதிகமாக உள்ளது. பயிர் சாய்தல் மற்றும் பூச்சி தாக்குதலைத் தவிர்க்க யூரியா மேலுரமிடுவதைக் குறைக்கவும்."
        )

    # 2. Phosphorus Analysis
    if p_ha < SOIL_BENCHMARKS["phosphorus"]["low_threshold"]:
        statuses["phosphorus"] = "LOW"
        scores["phosphorus"] = max(25, min(65, int((p_ha / 10.0) * 65)))
        recommendations_en.append(
            f"Phosphorus is deficient ({phosphorus:.1f} {unit}). Incorporate Single Super Phosphate (SSP) or DAP as basal. Apply Phosphate Solubilizing Bacteria (PSB) @ 2 kg/acre."
        )
        recommendations_ta.append(
            f"மணிச்சத்து குறைவாக உள்ளது ({phosphorus:.1f} {unit}). அடியுரமாக சூப்பர் பாஸ்பேட் (SSP) அல்லது டிஏபி இடவும். பாஸ்போபாக்டீரியா உயிரி உரத்தை எக்கருக்கு 2 கிலோ இடவும்."
        )
    elif p_ha <= SOIL_BENCHMARKS["phosphorus"]["high_threshold"]:
        statuses["phosphorus"] = "OPTIMUM"
        scores["phosphorus"] = 95
    else:
        statuses["phosphorus"] = "HIGH"
        scores["phosphorus"] = 80
        recommendations_en.append(
            "Phosphorus is abundant. Avoid excess P fertilizer as it may induce Zinc and Iron micronutrient deficiencies."
        )
        recommendations_ta.append(
            "மணிச்சத்து போதுமானதை விட அதிகமாக உள்ளது. அதிக பாஸ்பரஸ் இடுவது துத்தநாகம் மற்றும் இரும்பு சத்துக் குறைபாட்டை உண்டாக்கும் என்பதால் குறைக்கவும்."
        )

    # 3. Potassium Analysis
    if k_ha < SOIL_BENCHMARKS["potassium"]["low_threshold"]:
        statuses["potassium"] = "LOW"
        scores["potassium"] = max(25, min(65, int((k_ha / 110.0) * 65)))
        recommendations_en.append(
            f"Potassium is low ({potassium:.1f} {unit}). Apply Muriate of Potash (MOP) or organic wood ash. Treat soil with Potash Mobilizing Bacteria (KSB) to unlock bound potash."
        )
        recommendations_ta.append(
            f"சாம்பல்சத்து குறைவாக உள்ளது ({potassium:.1f} {unit}). பொட்டாஷ் (MOP) அல்லது சாம்பல் இடவும். பொட்டாஷ் மொபிலைசிங் பாக்டீரியா (KSB) கொண்டு நிலத்தை வளப்படுத்தவும்."
        )
    elif k_ha <= SOIL_BENCHMARKS["potassium"]["high_threshold"]:
        statuses["potassium"] = "OPTIMUM"
        scores["potassium"] = 92
    else:
        statuses["potassium"] = "HIGH"
        scores["potassium"] = 85

    # 4. Soil pH Analysis
    if ph < 5.5:
        statuses["ph"] = "STRONGLY_ACIDIC"
        scores["ph"] = 45
        recommendations_en.append(
            f"Soil is strongly acidic (pH {ph:.2f}). Aluminium and Manganese toxicity may occur; apply Agricultural Limestone (CaCO3) or Dolomite @ 1.5 - 2.5 tons/ha based on buffer pH."
        )
        recommendations_ta.append(
            f"மண் கடுமையான அமிலத்தன்மை கொண்டது (pH {ph:.2f}). இதனைச் சமன்செய்ய எக்டருக்கு 1.5 முதல் 2.5 டன் விவசாய சுண்ணாம்பு அல்லது டோலமைட் இடவும்."
        )
    elif 5.5 <= ph < 6.5:
        statuses["ph"] = "MODERATELY_ACIDIC"
        scores["ph"] = 75
        recommendations_en.append(
            f"Soil is moderately acidic (pH {ph:.2f}). Well-suited for tea, coffee, potato; for cereals incorporate Farmyard Manure and biochar."
        )
        recommendations_ta.append(
            f"மண் மிதமான அமிலத்தன்மை கொண்டது (pH {ph:.2f}). தேயிலை, காபி, உருளைக்கிழங்குக்கு உகந்தது. தானியப் பயிர்களுக்கு தொழு உரம் இடவும்."
        )
    elif 6.5 <= ph <= 7.5:
        statuses["ph"] = "NEUTRAL_OPTIMUM"
        scores["ph"] = 98
    elif 7.5 < ph <= 8.5:
        statuses["ph"] = "MODERATELY_ALKALINE"
        scores["ph"] = 72
        recommendations_en.append(
            f"Soil is moderately alkaline (pH {ph:.2f}). Nutrient lockup (especially Zinc, Iron, Phosphorus) is common. Apply Zinc Sulphate (25 kg/ha) and green manure."
        )
        recommendations_ta.append(
            f"மண் மிதமான காரத்தன்மை கொண்டது (pH {ph:.2f}). துத்தநாகம் மற்றும் இரும்பு சத்துக் குறைபாட்டைத் தடுக்க ஜிங்க் சல்பேட் மற்றும் தக்கைப்பூண்டு தழை உரம் இடவும்."
        )
    else:
        statuses["ph"] = "STRONGLY_ALKALINE"
        scores["ph"] = 40
        recommendations_en.append(
            f"Soil is strongly alkaline/sodic (pH {ph:.2f}). Infiltration and aeration are severely impaired. Apply Agricultural Gypsum (CaSO4) @ 2 - 4 tons/ha followed by leaching with clean water."
        )
        recommendations_ta.append(
            f"மண் கடுமையான கார/களர் தன்மை கொண்டது (pH {ph:.2f}). மண்ணைச் சீர்திருத்த எக்டருக்கு 2 முதல் 4 டன் ஜிப்சம் இட்டு நீர் பாய்ச்சி வடிக்கவும்."
        )

    # 5. Soil Organic Carbon Analysis
    if organic_carbon < 0.50:
        statuses["organic_carbon"] = "LOW"
        scores["organic_carbon"] = 45
        recommendations_en.append(
            f"Soil Organic Carbon is deficient ({organic_carbon:.2f}%). Practice green manuring (sow Daincha or Sunn hemp and incorporate at 45 days) and apply 4 tons/acre FYM."
        )
        recommendations_ta.append(
            f"அங்கக கரிமச்சத்து குறைவாக உள்ளது ({organic_carbon:.2f}%). தக்கைப்பூண்டு அல்லது சணப்பை பயிரிட்டு 45 நாளில் மடக்கி உழவும்; எக்கருக்கு 4 டன் தொழு உரம் இடவும்."
        )
    elif organic_carbon <= 0.75:
        statuses["organic_carbon"] = "MEDIUM"
        scores["organic_carbon"] = 80
    else:
        statuses["organic_carbon"] = "HIGH"
        scores["organic_carbon"] = 95

    # 6. Soil Moisture Analysis
    if moisture < 20.0:
        statuses["moisture"] = "LOW"
        scores["moisture"] = 55
        recommendations_en.append(
            f"Soil moisture is low ({moisture:.1f}%). Implement drip irrigation, crop residue mulching, or schedule irrigation before applying solid fertilizers."
        )
        recommendations_ta.append(
            f"மண்ணின் ஈரப்பதம் குறைவாக உள்ளது ({moisture:.1f}%). உரமிடுவதற்கு முன் நீர் பாசனம் செய்யவும் அல்லது சொட்டுநீர் பாசனம், மூடாக்கு பயன்படுத்தவும்."
        )
    elif moisture <= 60.0:
        statuses["moisture"] = "OPTIMUM"
        scores["moisture"] = 95
    else:
        statuses["moisture"] = "SATURATED"
        scores["moisture"] = 70
        recommendations_en.append(
            f"Soil moisture is saturated/waterlogged ({moisture:.1f}%). Suitable for wetland rice, but dryland crops require field drainage ditches to prevent root asphyxiation."
        )
        recommendations_ta.append(
            f"நிலத்தில் நீர் தேங்கியுள்ளது ({moisture:.1f}%). நெல்லுக்கு உகந்தது; இதர பயிர்களுக்கு வேர் அழுகலைத் தடுக்க வடிகால் வசதி செய்யவும்."
        )

    # Weighted Overall Soil Health Index (0 - 100)
    # Weights: N: 0.20, P: 0.20, K: 0.20, pH: 0.20, OC: 0.15, Moisture: 0.05
    overall_index = round(
        scores["nitrogen"] * 0.20 +
        scores["phosphorus"] * 0.20 +
        scores["potassium"] * 0.20 +
        scores["ph"] * 0.20 +
        scores["organic_carbon"] * 0.15 +
        scores["moisture"] * 0.05,
        1
    )

    if overall_index >= 85:
        health_grade = "EXCELLENT"
        health_grade_ta = "சிறந்தது (வளமான மண்)"
    elif overall_index >= 70:
        health_grade = "GOOD"
        health_grade_ta = "நல்ல வளம்"
    elif overall_index >= 50:
        health_grade = "MODERATE"
        health_grade_ta = "மிதமான வளம் (மேம்பாடு தேவை)"
    else:
        health_grade = "POOR"
        health_grade_ta = "குறைந்த வளம் (உடனடி சீரமைப்பு தேவை)"

    return {
        "overall_index": overall_index,
        "health_grade": health_grade,
        "health_grade_ta": health_grade_ta,
        "parameter_statuses": statuses,
        "parameter_scores": scores,
        "recommendations_en": recommendations_en,
        "recommendations_ta": recommendations_ta,
        "raw_values": {
            "nitrogen": nitrogen,
            "phosphorus": phosphorus,
            "potassium": potassium,
            "ph": ph,
            "organic_carbon": organic_carbon,
            "moisture": moisture,
            "soil_type": soil_type,
            "unit": unit
        }
    }
