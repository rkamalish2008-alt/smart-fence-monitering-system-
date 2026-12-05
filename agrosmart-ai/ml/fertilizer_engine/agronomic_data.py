"""
AgroSmart AI - Agronomic Crop & Fertilizer Reference Knowledge Base
Compiled from ICAR (Indian Council of Agricultural Research), TNAU (Tamil Nadu Agricultural University),
and the Indian National Soil Health Card Scheme standards.
Includes comprehensive crop nutrient targets, phenological stages, and bilingual (English/Tamil) metadata.
"""

CROP_AGRONOMIC_PROFILES = {
    "rice": {
        "name": "Rice (Paddy)",
        "tamil_name": "நெல்",
        "category": "Cereal",
        "tamil_category": "தானியம்",
        "soil_types": ["Clay loam", "Clay", "Alluvial", "Silty clay"],
        "ideal_ph_range": [5.5, 7.2],
        "ideal_temp_range": [20.0, 35.0],
        "ideal_rainfall_range": [150.0, 300.0],
        "ideal_humidity_range": [70.0, 90.0],
        "growing_season": "Kharif / Samba / Navarai",
        "tamil_season": "கார் / சம்பா / நவரை",
        "npk_target_kg_ha": {"N": 120, "P": 60, "K": 60},
        "npk_target_kg_acre": {"N": 48.5, "P": 24.3, "K": 24.3},
        "cultivation_considerations": (
            "Requires standing water layer (2-5 cm) from tillering to flowering. "
            "Split Nitrogen into 3 equal doses: basal, active tillering, and panicle initiation. "
            "Apply Zinc Sulphate @ 25 kg/ha if zinc deficiency (Khaira disease) is observed."
        ),
        "tamil_considerations": (
            "தூர்கட்டும் பருவம் முதல் பூக்கும் பருவம் வரை 2-5 செ.மீ நீர் தேங்குதல் அவசியம். "
            "தழைச்சத்தை அடி உரம், தூர்கட்டும் பருவம், கதிர் உருவாகும் பருவம் என மூன்று முறையாகப் பிரித்து இடவும். "
            "துத்தநாகக் குறைபாட்டைத் தவிர்க்க எக்டருக்கு 25 கிலோ ஜிங்க் சல்பேட் இடவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600&auto=format&fit=crop"
    },
    "maize": {
        "name": "Maize (Corn)",
        "tamil_name": "மக்காச்சோளம்",
        "category": "Cereal",
        "tamil_category": "தானியம்",
        "soil_types": ["Loamy soil", "Sandy loam", "Well-drained Red loam"],
        "ideal_ph_range": [6.0, 7.5],
        "ideal_temp_range": [18.0, 32.0],
        "ideal_rainfall_range": [60.0, 120.0],
        "ideal_humidity_range": [55.0, 75.0],
        "growing_season": "Kharif / Rabi",
        "tamil_season": "காரிஃப் / ராபி",
        "npk_target_kg_ha": {"N": 120, "P": 60, "K": 40},
        "npk_target_kg_acre": {"N": 48.5, "P": 24.3, "K": 16.2},
        "cultivation_considerations": (
            "Sensitive to waterlogging; ensure proper drainage furrows. "
            "Critical irrigation stages: knee-high stage, tasseling, and grain filling. "
            "Full Phosphorus and Potassium as basal; split Nitrogen."
        ),
        "tamil_considerations": (
            "நீர் தேங்குதலைத் தாங்காது; வடிகால் வசதி மிகவும் அவசியம். "
            "முழங்கால் உயரம், பூக்கும் பருவம் மற்றும் கதிர் பால் பிடிக்கும் பருவங்களில் பாசனம் தேவை. "
            "முழு மணிச்சத்து மற்றும் சாம்பல்ச்சத்தை அடியுரமாக இடவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop"
    },
    "cotton": {
        "name": "Cotton",
        "tamil_name": "பருத்தி",
        "category": "Commercial Fiber",
        "tamil_category": "பணப்பயிர்",
        "soil_types": ["Deep Black cotton soil", "Well-drained Clay loam"],
        "ideal_ph_range": [6.5, 8.2],
        "ideal_temp_range": [21.0, 35.0],
        "ideal_rainfall_range": [60.0, 110.0],
        "ideal_humidity_range": [50.0, 75.0],
        "growing_season": "Kharif / Early Rabi",
        "tamil_season": "காரிஃப் / ஆடிப்பட்டம்",
        "npk_target_kg_ha": {"N": 100, "P": 50, "K": 50},
        "npk_target_kg_acre": {"N": 40.5, "P": 20.2, "K": 20.2},
        "cultivation_considerations": (
            "Requires warm sunny days during boll opening and harvesting. "
            "Apply Boron spray (0.1%) during square formation to prevent flower drop. "
            "Avoid high Nitrogen during later vegetative stage to prevent excessive canopy growth."
        ),
        "tamil_considerations": (
            "காய் வெடிக்கும் மற்றும் அறுவடை காலத்தில் நல்ல வெயில் தேவை. "
            "பூ உதிர்வதைத் தடுக்க மொட்டு விடும் பருவத்தில் போரான் (0.1%) தெளிக்கவும். "
            "பயிர் அதிகமாக இலை தழைகளாக வளர்வதைத் தவிர்க்க பிந்தைய பருவத்தில் தழைச்சத்தைக் குறைக்கவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&auto=format&fit=crop"
    },
    "chickpea": {
        "name": "Chickpea (Bengal Gram)",
        "tamil_name": "கொண்டைக்கடலை",
        "category": "Pulse",
        "tamil_category": "பயறு வகை",
        "soil_types": ["Sandy loam", "Loamy soil", "Medium Black soil"],
        "ideal_ph_range": [6.0, 8.0],
        "ideal_temp_range": [15.0, 26.0],
        "ideal_rainfall_range": [40.0, 90.0],
        "ideal_humidity_range": [40.0, 65.0],
        "growing_season": "Rabi (Winter)",
        "tamil_season": "ராபி (குளிர்காலம்)",
        "npk_target_kg_ha": {"N": 20, "P": 50, "K": 20},
        "npk_target_kg_acre": {"N": 8.1, "P": 20.2, "K": 8.1},
        "cultivation_considerations": (
            "Leguminous crop fixing atmospheric Nitrogen via root nodules. "
            "Seed treatment with Rhizobium and PSB culture increases root nodulation by 30%. "
            "Avoid heavy irrigation during flowering to prevent flower shedding."
        ),
        "tamil_considerations": (
            "வேர் முடிச்சுகள் மூலம் காற்றில் உள்ள தழைச்சத்தைக் கிரகிக்கும் பயறு வகை. "
            "ரைசோபியம் மற்றும் பாஸ்போபாக்டீரியா கொண்டு விதை நேர்த்தி செய்வது வேர் முடிச்சுகளை 30% அதிகரிக்கும். "
            "பூக்கும் தருணத்தில் அதிக பாசனம் செய்வதைத் தவிர்க்கவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=600&auto=format&fit=crop"
    },
    "kidneybeans": {
        "name": "Kidney Beans (Rajma)",
        "tamil_name": "ராஜ்மா / காராமணி வகை",
        "category": "Pulse",
        "tamil_category": "பயறு வகை",
        "soil_types": ["Light Loam", "Sandy loam with good organic matter"],
        "ideal_ph_range": [5.8, 6.8],
        "ideal_temp_range": [16.0, 24.0],
        "ideal_rainfall_range": [80.0, 150.0],
        "ideal_humidity_range": [50.0, 70.0],
        "growing_season": "Rabi in plains / Kharif in hills",
        "tamil_season": "ராபி / மலைப்பகுதி காரிஃப்",
        "npk_target_kg_ha": {"N": 80, "P": 60, "K": 40},
        "npk_target_kg_acre": {"N": 32.4, "P": 24.3, "K": 16.2},
        "cultivation_considerations": (
            "Poor natural root nodulation compared to other pulses; requires moderate basal Nitrogen. "
            "Ensure moist, well-aerated seedbed; intolerant of water stagnation."
        ),
        "tamil_considerations": (
            "மற்ற பயறுகளை விட வேர் முடிச்சுகள் குறைவு என்பதால் தழைச்சத்து உரம் சீராகத் தேவை. "
            "விதை படுக்கை ஈரப்பதமாகவும், நல்ல காற்றோட்டமாகவும் இருக்க வேண்டும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&auto=format&fit=crop"
    },
    "pigeonpeas": {
        "name": "Pigeonpeas (Red Gram / Arhar)",
        "tamil_name": "துவரை",
        "category": "Pulse",
        "tamil_category": "பயறு வகை",
        "soil_types": ["Deep Loam", "Well-drained Red loam", "Black soil"],
        "ideal_ph_range": [6.5, 7.5],
        "ideal_temp_range": [20.0, 35.0],
        "ideal_rainfall_range": [60.0, 140.0],
        "ideal_humidity_range": [50.0, 75.0],
        "growing_season": "Kharif",
        "tamil_season": "காரிஃப் (ஆடிப்பட்டம்)",
        "npk_target_kg_ha": {"N": 25, "P": 50, "K": 20},
        "npk_target_kg_acre": {"N": 10.1, "P": 20.2, "K": 8.1},
        "cultivation_considerations": (
            "Deep tap root system confers excellent drought tolerance. "
            "Foliar spray of 2% DAP or Pulse Wonder at flowering significantly boosts pod set."
        ),
        "tamil_considerations": (
            "ஆழமான ஆணிவேர் அமைப்பு இருப்பதால் வறட்சியைத் தாங்கி வளரும். "
            "பூக்கும் பருவத்தில் 2% டிஏபி அல்லது பல்ஸ் வொண்டர் தெளிப்பது காய்பிடிப்பை அதிகரிக்கும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop"
    },
    "mothbeans": {
        "name": "Moth Beans",
        "tamil_name": "நரிப்பயறு",
        "category": "Arid Pulse",
        "tamil_category": "வறட்சி பயறு",
        "soil_types": ["Sandy soil", "Arid Sandy loam"],
        "ideal_ph_range": [6.5, 8.5],
        "ideal_temp_range": [24.0, 38.0],
        "ideal_rainfall_range": [30.0, 70.0],
        "ideal_humidity_range": [35.0, 60.0],
        "growing_season": "Kharif (Monsoon)",
        "tamil_season": "காரிஃப்",
        "npk_target_kg_ha": {"N": 15, "P": 30, "K": 15},
        "npk_target_kg_acre": {"N": 6.1, "P": 12.1, "K": 6.1},
        "cultivation_considerations": (
            "Extremely drought and heat tolerant arid crop. "
            "Acts as excellent green cover crop to control soil erosion in drylands."
        ),
        "tamil_considerations": (
            "கடுமையான வறட்சி மற்றும் வெப்பத்தைத் தாங்கி வளரும் வறண்ட நிலப் பயிர். "
            "மண் அரிப்பைத் தடுக்கும் அருமையான மூடு பயிராகவும் பயன்படுகிறது."
        ),
        "image_url": "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&auto=format&fit=crop"
    },
    "mungbean": {
        "name": "Mung Bean (Green Gram)",
        "tamil_name": "பாசிப்பயறு",
        "category": "Pulse",
        "tamil_category": "பயறு வகை",
        "soil_types": ["Loam", "Sandy loam", "Alluvial soil"],
        "ideal_ph_range": [6.2, 7.5],
        "ideal_temp_range": [25.0, 35.0],
        "ideal_rainfall_range": [40.0, 80.0],
        "ideal_humidity_range": [50.0, 75.0],
        "growing_season": "Kharif / Summer / Rabi rice-fallow",
        "tamil_season": "கோடை / காரிஃப் / நவரை",
        "npk_target_kg_ha": {"N": 20, "P": 40, "K": 20},
        "npk_target_kg_acre": {"N": 8.1, "P": 16.2, "K": 8.1},
        "cultivation_considerations": (
            "Short duration (60-70 days) ideal for intercropping or catch cropping. "
            "Requires adequate soil moisture at germination and pod filling stages."
        ),
        "tamil_considerations": (
            "குறுகிய காலப் பயிர் (60-70 நாட்கள்); ஊடுபயிருக்கு மிகவும் ஏற்றது. "
            "முளைக்கும் பருவம் மற்றும் காய் பிடிக்கும் பருவத்தில் மிதமான பாசனம் அவசியம்."
        ),
        "image_url": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop"
    },
    "blackgram": {
        "name": "Black Gram (Urad)",
        "tamil_name": "உளுந்து",
        "category": "Pulse",
        "tamil_category": "பயறு வகை",
        "soil_types": ["Clay loam", "Black cotton soil", "Loam"],
        "ideal_ph_range": [6.5, 7.8],
        "ideal_temp_range": [25.0, 35.0],
        "ideal_rainfall_range": [45.0, 90.0],
        "ideal_humidity_range": [55.0, 75.0],
        "growing_season": "Kharif / Rabi / Rice-fallow",
        "tamil_season": "காரிஃப் / நெல் தரிசு பயிர்",
        "npk_target_kg_ha": {"N": 25, "P": 50, "K": 25},
        "npk_target_kg_acre": {"N": 10.1, "P": 20.2, "K": 10.1},
        "cultivation_considerations": (
            "Ideal for rice-fallow relay cropping in Cauvery and southern river basins. "
            "Foliar spray of 2% DAP or TNAU Pulse Wonder at flower initiation reduces flower drop."
        ),
        "tamil_considerations": (
            "காவேரி டெல்டா நெல் தரிசு உளுந்து சாகுபடிக்கு மிகவும் சிறந்தது. "
            "பூக்கும் பருவத்தில் 2% டிஏபி தெளிப்பது பூ உதிர்வைத் தடுத்து விளைச்சலை 20% உயர்த்தும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600&auto=format&fit=crop"
    },
    "lentil": {
        "name": "Lentil (Masoor)",
        "tamil_name": "மசூர் பருப்பு",
        "category": "Pulse",
        "tamil_category": "பயறு வகை",
        "soil_types": ["Silt loam", "Clay loam", "Alluvial"],
        "ideal_ph_range": [6.0, 7.5],
        "ideal_temp_range": [15.0, 25.0],
        "ideal_rainfall_range": [35.0, 65.0],
        "ideal_humidity_range": [50.0, 70.0],
        "growing_season": "Rabi (Winter)",
        "tamil_season": "ராபி (குளிர்காலம்)",
        "npk_target_kg_ha": {"N": 20, "P": 40, "K": 20},
        "npk_target_kg_acre": {"N": 8.1, "P": 16.2, "K": 8.1},
        "cultivation_considerations": (
            "Cool season grain legume. Inoculate with Rhizobium leguminosarum strain. "
            "Avoid acidic or saline soils."
        ),
        "tamil_considerations": (
            "குளிர்கால பயறு வகை. ரைசோபியம் உயிரி உரம் கொண்டு விதை நேர்த்தி செய்யவும். "
            "களர் அல்லது அமில மண்ணைத் தவிர்க்கவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=600&auto=format&fit=crop"
    },
    "banana": {
        "name": "Banana",
        "tamil_name": "வாழை",
        "category": "Fruit Crop",
        "tamil_category": "பழப்பயிர்",
        "soil_types": ["Deep rich Loam", "Clay loam with high organic carbon"],
        "ideal_ph_range": [6.0, 7.5],
        "ideal_temp_range": [22.0, 32.0],
        "ideal_rainfall_range": [100.0, 200.0],
        "ideal_humidity_range": [70.0, 85.0],
        "growing_season": "Year-round / Perennial",
        "tamil_season": "ஆண்டு முழுவதும்",
        "npk_target_kg_ha": {"N": 200, "P": 60, "K": 300},
        "npk_target_kg_acre": {"N": 81.0, "P": 24.3, "K": 121.5},
        "cultivation_considerations": (
            "High potassium demanding crop. Split Potassium and Nitrogen across 4 vegetative intervals. "
            "Requires continuous uniform soil moisture; apply drip irrigation and trash mulching."
        ),
        "tamil_considerations": (
            "அதிக சாம்பல்சத்து (Potash) தேவைப்படும் பயிர். பொட்டாஷை 4 தவணைகளாகப் பிரித்து இடவும். "
            "சீரான ஈரப்பதம் தேவை; சொட்டுநீர் பாசனம் மற்றும் வாழை சருகு மூடாக்கு சிறந்தது."
        ),
        "image_url": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop"
    },
    "mango": {
        "name": "Mango",
        "tamil_name": "மா",
        "category": "Orchard Fruit",
        "tamil_category": "பழப்பயிர்",
        "soil_types": ["Deep well-drained Red loam", "Alluvial"],
        "ideal_ph_range": [5.5, 7.5],
        "ideal_temp_range": [24.0, 35.0],
        "ideal_rainfall_range": [60.0, 110.0],
        "ideal_humidity_range": [45.0, 70.0],
        "growing_season": "Perennial Orchard",
        "tamil_season": "நிரந்தர பழத்தோட்டம்",
        "npk_target_kg_ha": {"N": 100, "P": 50, "K": 100},
        "npk_target_kg_acre": {"N": 40.5, "P": 20.2, "K": 40.5},
        "cultivation_considerations": (
            "Requires dry weather before flowering (Nov-Dec) to induce floral buds. "
            "Withhold irrigation 2 months prior to flowering to promote prolific blossom."
        ),
        "tamil_considerations": (
            "பூ அரும்புகள் தோன்ற பூப்பதற்கு முன் (நவம்பர்-டிசம்பர்) உலர்ந்த வானிலை தேவை. "
            "பூக்கத் தொடங்குவதற்கு இரண்டு மாதங்களுக்கு முன் பாசனத்தை நிறுத்துவது பூக்களின் எண்ணிக்கையை அதிகரிக்கும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&auto=format&fit=crop"
    },
    "grapes": {
        "name": "Grapes",
        "tamil_name": "திராட்சை",
        "category": "Vineyard Fruit",
        "tamil_category": "பழப்பயிர்",
        "soil_types": ["Gravelly loam", "Sandy loam", "Red soil"],
        "ideal_ph_range": [6.5, 8.0],
        "ideal_temp_range": [15.0, 35.0],
        "ideal_rainfall_range": [50.0, 90.0],
        "ideal_humidity_range": [40.0, 70.0],
        "growing_season": "Perennial Vine",
        "tamil_season": "ஆண்டு பயிர்",
        "npk_target_kg_ha": {"N": 120, "P": 80, "K": 160},
        "npk_target_kg_acre": {"N": 48.5, "P": 32.4, "K": 64.8},
        "cultivation_considerations": (
            "Pruning schedule (foundation pruning in summer, forward pruning in autumn) governs yield. "
            "High susceptibility to Downy and Powdery Mildew under high humidity."
        ),
        "tamil_considerations": (
            "கவாத்து (Pruning) முறை திராட்சை மகசூலைத் தீர்மானிக்கிறது. "
            "அதிக ஈரப்பதம் நிலவும் போது சாம்பல் நோய் மற்றும் அடிச்சாம்பல் நோய் தடுப்பு முறைகளை மேற்கொள்ளவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600&auto=format&fit=crop"
    },
    "watermelon": {
        "name": "Watermelon",
        "tamil_name": "தர்பூசணி",
        "category": "Cucurbit / Fruit",
        "tamil_category": "பழப்பயிர்",
        "soil_types": ["Sandy loam", "Riverbed Alluvial", "Red Sandy soil"],
        "ideal_ph_range": [6.0, 7.0],
        "ideal_temp_range": [24.0, 35.0],
        "ideal_rainfall_range": [40.0, 60.0],
        "ideal_humidity_range": [45.0, 65.0],
        "growing_season": "Zaid / Summer",
        "tamil_season": "கோடைப் பட்டம்",
        "npk_target_kg_ha": {"N": 80, "P": 50, "K": 60},
        "npk_target_kg_acre": {"N": 32.4, "P": 20.2, "K": 24.3},
        "cultivation_considerations": (
            "Thrives in warm, dry weather with plenty of sunshine. "
            "Reduce irrigation during fruit ripening to boost Total Soluble Solids (Brix sweetness)."
        ),
        "tamil_considerations": (
            "நல்ல சூரிய வெளிச்சமும், வறண்ட வெப்பமும் உள்ள காலங்களில் நன்கு விளையும். "
            "பழம் முதிரும் தருவாயில் பாசனத்தைக் குறைப்பது பழத்தின் இனிப்புத்தன்மையை அதிகரிக்கும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop"
    },
    "muskmelon": {
        "name": "Muskmelon (Cantaloupe)",
        "tamil_name": "முலாம் பழம்",
        "category": "Cucurbit / Fruit",
        "tamil_category": "பழப்பயிர்",
        "soil_types": ["Sandy loam", "Rich Loamy soil"],
        "ideal_ph_range": [6.0, 7.2],
        "ideal_temp_range": [24.0, 32.0],
        "ideal_rainfall_range": [30.0, 60.0],
        "ideal_humidity_range": [50.0, 65.0],
        "growing_season": "Zaid / Summer",
        "tamil_season": "கோடைப் பட்டம்",
        "npk_target_kg_ha": {"N": 80, "P": 40, "K": 50},
        "npk_target_kg_acre": {"N": 32.4, "P": 16.2, "K": 20.2},
        "cultivation_considerations": (
            "Requires well-drained sandy beds. Excess humidity causes fungal fruit rots. "
            "Apply Boron and Calcium foliar spray to prevent fruit cracking."
        ),
        "tamil_considerations": (
            "நல்ல வடிகால் வசதியுள்ள மணல் கலந்த நிலம் சிறந்தது. "
            "பழங்கள் வெடிப்பதைத் தவிர்க்க போரான் மற்றும் கால்சியம் நுண்ணூட்டச் சத்து தெளிக்கவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop"
    },
    "apple": {
        "name": "Apple",
        "tamil_name": "ஆப்பிள்",
        "category": "Temperate Fruit",
        "tamil_category": "குளிர் பழப்பயிர்",
        "soil_types": ["Loamy soil", "Deep mountain soil with organic matter"],
        "ideal_ph_range": [5.5, 6.8],
        "ideal_temp_range": [12.0, 24.0],
        "ideal_rainfall_range": [100.0, 150.0],
        "ideal_humidity_range": [55.0, 75.0],
        "growing_season": "Temperate Hill Perennial",
        "tamil_season": "குளிர் மலைப்பகுதி",
        "npk_target_kg_ha": {"N": 70, "P": 35, "K": 70},
        "npk_target_kg_acre": {"N": 28.3, "P": 14.2, "K": 28.3},
        "cultivation_considerations": (
            "Requires 800-1200 chilling hours (< 7°C) for dormancy breaking. "
            "Grown primarily in temperate hill zones (Himachal, Kashmir, Nilgiris high altitudes)."
        ),
        "tamil_considerations": (
            "உறக்க நிலையை உடைத்து தளிர்க்க 800-1200 மணிநேரக் குளிர் (< 7°C) தேவைப்படும் பயிர். "
            "நீலகிரி போன்ற உயரமான குளிர் மலைப் பகுதிகளில் மட்டுமே பயிரிட முடியும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop"
    },
    "orange": {
        "name": "Orange (Citrus)",
        "tamil_name": "ஆரஞ்சு",
        "category": "Citrus Fruit",
        "tamil_category": "சிட்ரஸ் பழப்பயிர்",
        "soil_types": ["Light Loam", "Sub-tropical Sandy loam", "Well-drained Red loam"],
        "ideal_ph_range": [6.0, 7.5],
        "ideal_temp_range": [18.0, 32.0],
        "ideal_rainfall_range": [80.0, 130.0],
        "ideal_humidity_range": [60.0, 80.0],
        "growing_season": "Perennial Subtropical",
        "tamil_season": "ஆண்டு முழுவதும்",
        "npk_target_kg_ha": {"N": 120, "P": 60, "K": 90},
        "npk_target_kg_acre": {"N": 48.5, "P": 24.3, "K": 36.4},
        "cultivation_considerations": (
            "Zinc and Iron deficiencies are common; apply micronutrient mixture spray twice annually. "
            "Ensure protection against Citrus Canker and Green Bug."
        ),
        "tamil_considerations": (
            "ஜிங்க் மற்றும் இரும்புச்சத்துக் குறைபாடு அடிக்கடி ஏற்படும்; நுண்ணூட்டக் கலவை தெளிக்கவும். "
            "சிட்ரஸ் கேன்கர் மற்றும் இலைப்புழு தாக்குதலில் இருந்து பாதுகாக்கவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1547514701-42782101795e?w=600&auto=format&fit=crop"
    },
    "papaya": {
        "name": "Papaya",
        "tamil_name": "பப்பாளி",
        "category": "Tropical Fruit",
        "tamil_category": "பழப்பயிர்",
        "soil_types": ["Deep rich Loam", "Sandy loam with high drainage"],
        "ideal_ph_range": [6.0, 7.0],
        "ideal_temp_range": [22.0, 35.0],
        "ideal_rainfall_range": [100.0, 200.0],
        "ideal_humidity_range": [65.0, 85.0],
        "growing_season": "Tropical Perennial",
        "tamil_season": "ஆண்டு முழுவதும்",
        "npk_target_kg_ha": {"N": 150, "P": 150, "K": 200},
        "npk_target_kg_acre": {"N": 60.7, "P": 60.7, "K": 81.0},
        "cultivation_considerations": (
            "Extremely sensitive to water stagnation (causes collar rot within 24 hours). "
            "Apply ring method of fertilization 50 cm away from the trunk."
        ),
        "tamil_considerations": (
            "நீர் தேங்குவதை அடியோடு தாங்காது (தண்டு அழுகல் நோய் 24 மணிநேரத்தில் தாக்கும்). "
            "தண்டிலிருந்து 50 செ.மீ தள்ளி வட்டப்பாத்தி அமைத்து உரமிடவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=600&auto=format&fit=crop"
    },
    "coconut": {
        "name": "Coconut",
        "tamil_name": "தென்னை",
        "category": "Plantation Crop",
        "tamil_category": "தோட்டக்கலைப் பயிர்",
        "soil_types": ["Coastal Sandy", "Alluvial", "Red Sandy loam"],
        "ideal_ph_range": [5.2, 8.0],
        "ideal_temp_range": [22.0, 34.0],
        "ideal_rainfall_range": [130.0, 250.0],
        "ideal_humidity_range": [70.0, 90.0],
        "growing_season": "Perennial Plantation",
        "tamil_season": "நிரந்தர பயிர்",
        "npk_target_kg_ha": {"N": 100, "P": 60, "K": 180},
        "npk_target_kg_acre": {"N": 40.5, "P": 24.3, "K": 72.8},
        "cultivation_considerations": (
            "Heavy feeder of Potassium and Chlorine; Common salt (NaCl @ 1 kg/palm) boosts nuts. "
            "Apply 50 kg Farmyard manure + 5 kg Neem cake per palm annually before monsoon."
        ),
        "tamil_considerations": (
            "அதிக பொட்டாசியம் மற்றும் குளோரின் சத்து தேவை; மரம் ஒன்றுக்கு 1 கிலோ கல் உப்பு இடுவது காய் பிடிப்பை அதிகரிக்கும். "
            "ஆண்டுக்கு ஒரு மரத்திற்கு 50 கிலோ மக்கிய தொழு உரம் மற்றும் 5 கிலோ வேப்பம்பிண்ணாக்கு இடவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1544979590-37e9b47eb705?w=600&auto=format&fit=crop"
    },
    "jute": {
        "name": "Jute (Golden Fiber)",
        "tamil_name": "சணல்",
        "category": "Bast Fiber",
        "tamil_category": "நார்ப் பயிர்",
        "soil_types": ["Alluvial silt loam", "Clay loam"],
        "ideal_ph_range": [6.0, 7.5],
        "ideal_temp_range": [24.0, 35.0],
        "ideal_rainfall_range": [140.0, 220.0],
        "ideal_humidity_range": [75.0, 90.0],
        "growing_season": "Kharif / Pre-monsoon",
        "tamil_season": "காரிஃப்",
        "npk_target_kg_ha": {"N": 60, "P": 30, "K": 30},
        "npk_target_kg_acre": {"N": 24.3, "P": 12.1, "K": 12.1},
        "cultivation_considerations": (
            "Requires abundant clean retting water bodies for fiber extraction. "
            "Apply Nitrogen in two splits to enhance plant elongation and bast fiber tensile strength."
        ),
        "tamil_considerations": (
            "நார் பிரித்தெடுக்க நல்ல சுத்தமான ஊறவைக்கும் நீர் நிலைகள் தேவை. "
            "தண்டின் நீளம் மற்றும் நாரின் வலிமையை அதிகரிக்க தழைச்சத்தை இரண்டு தவணைகளாக இடவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=600&auto=format&fit=crop"
    },
    "coffee": {
        "name": "Coffee (Arabica / Robusta)",
        "tamil_name": "காபி",
        "category": "Plantation Beverage",
        "tamil_category": "தோட்டப்பயிர்",
        "soil_types": ["Deep rich Forest loam", "Humus-rich Red volcanic loam"],
        "ideal_ph_range": [5.5, 6.5],
        "ideal_temp_range": [18.0, 28.0],
        "ideal_rainfall_range": [140.0, 220.0],
        "ideal_humidity_range": [65.0, 85.0],
        "growing_season": "Hill Shade Plantation",
        "tamil_season": "நிழல் தரும் மலைப்பயிர்",
        "npk_target_kg_ha": {"N": 120, "P": 90, "K": 120},
        "npk_target_kg_acre": {"N": 48.5, "P": 36.4, "K": 48.5},
        "cultivation_considerations": (
            "Cultivated under two-tier shade trees (Silver Oak, Dadap). "
            "Blossom showers in March-April are critical for uniform berry setting."
        ),
        "tamil_considerations": (
            "இரு அடுக்கு நிழல் மரங்களின் கீழ் பயிரிடப்படுகிறது (சில்வர் ஓக், முள்முருங்கை). "
            "மார்ச்-ஏப்ரல் மாத கோடை மழை காபி பூத்து காய் பிடிப்பதற்கு மிகவும் இன்றியமையாதது."
        ),
        "image_url": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop"
    },
    "pomegranate": {
        "name": "Pomegranate",
        "tamil_name": "மாதுளை",
        "category": "Arid / Semi-arid Fruit",
        "tamil_category": "பழப்பயிர்",
        "soil_types": ["Sandy loam", "Gravelly Red loam", "Deep Loam"],
        "ideal_ph_range": [6.5, 8.2],
        "ideal_temp_range": [20.0, 38.0],
        "ideal_rainfall_range": [50.0, 90.0],
        "ideal_humidity_range": [40.0, 65.0],
        "growing_season": "Ambe / Mrig / Hasta Bahar",
        "tamil_season": "ஆண்டு முழுவதும் (பாகார் முறை)",
        "npk_target_kg_ha": {"N": 100, "P": 50, "K": 80},
        "npk_target_kg_acre": {"N": 40.5, "P": 20.2, "K": 32.4},
        "cultivation_considerations": (
            "Bahar regulation (water stress induction) dictates flowering time. "
            "Prone to Bacterial Blight (Telya); maintain proper orchard sanitation and copper sprays."
        ),
        "tamil_considerations": (
            "பாகார் முறை மூலம் நீர் நிறுத்தம் செய்து பூக்கும் காலத்தைக் கட்டுப்படுத்தலாம். "
            "பாக்டீரியா கருகல் நோய் தாக்காமல் இருக்க செப்பு மருந்து தெளித்து தோட்டத்தை சுத்தமாக வைத்திருக்கவும்."
        ),
        "image_url": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop"
    }
}

COMMERCIAL_FERTILIZERS = {
    "urea": {
        "name": "Urea",
        "tamil_name": "யூரியா",
        "category": "Chemical",
        "tamil_category": "வேதியியல் உரம்",
        "n_percent": 46.0,
        "p_percent": 0.0,
        "k_percent": 0.0,
        "standard_bag_weight_kg": 45.0,
        "precautions": "Avoid application in standing water without incorporation. Do not mix directly with SSP or lime.",
        "tamil_precautions": "தேங்கிய நீரில் நேரடியாக இடவேண்டாம். சூப்பர் பாஸ்பேட் அல்லது சுண்ணம்புடன் உடனே கலக்க வேண்டாம்."
    },
    "dap": {
        "name": "Di-Ammonium Phosphate (DAP)",
        "tamil_name": "டி.ஏ.பி (DAP)",
        "category": "Chemical",
        "tamil_category": "வேதியியல் உரம்",
        "n_percent": 18.0,
        "p_percent": 46.0,
        "k_percent": 0.0,
        "standard_bag_weight_kg": 50.0,
        "precautions": "Best applied as basal placement below seed level. Do not mix with calcium nitrate.",
        "tamil_precautions": "விதைக்குக் கீழே அடியுரமாக இடுவது மிகவும் சிறந்தது."
    },
    "mop": {
        "name": "Muriate of Potash (MOP)",
        "tamil_name": "பொட்டாஷ் (MOP)",
        "category": "Chemical",
        "tamil_category": "வேதியியல் உரம்",
        "n_percent": 0.0,
        "p_percent": 0.0,
        "k_percent": 60.0,
        "standard_bag_weight_kg": 50.0,
        "precautions": "Avoid excessive doses on chloride-sensitive crops (tobacco, potato).",
        "tamil_precautions": "குளோரைடைத் தாங்காத பயிர்களில் கவனமாகப் பயன்படுத்தவும்."
    },
    "ssp": {
        "name": "Single Super Phosphate (SSP)",
        "tamil_name": "சூப்பர் பாஸ்பேட் (SSP)",
        "category": "Chemical",
        "tamil_category": "வேதியியல் உரம்",
        "n_percent": 0.0,
        "p_percent": 16.0,
        "k_percent": 0.0,
        "extra_nutrients": "11% Sulphur, 19% Calcium",
        "extra_tamil": "11% கந்தகம், 19% சுண்ணாம்பு",
        "standard_bag_weight_kg": 50.0,
        "precautions": "Excellent source of Phosphorus and Sulphur for oilseeds and pulses.",
        "tamil_precautions": "எண்ணெய் வித்துக்கள் மற்றும் பயறு வகைகளுக்கு பாஸ்பரஸ் மற்றும் கந்தகத்தை அளிக்கிறது."
    },
    "npk_complex": {
        "name": "Complex NPK (10:26:26)",
        "tamil_name": "காம்ப்ளக்ஸ் NPK (10:26:26)",
        "category": "Chemical",
        "tamil_category": "வேதியியல் உரம்",
        "n_percent": 10.0,
        "p_percent": 26.0,
        "k_percent": 26.0,
        "standard_bag_weight_kg": 50.0,
        "precautions": "Well-balanced basal fertilizer for high potash crops like banana and sugarcane.",
        "tamil_precautions": "அதிக பொட்டாஷ் தேவைப்படும் வாழை, கரும்பு பயிர்களுக்கு சமச்சீரான அடியுரம்."
    }
}

ORGANIC_ALTERNATIVES = [
    {
        "name": "Vermicompost",
        "tamil_name": "மண்புழு உரம்",
        "category": "Organic",
        "tamil_category": "இயற்கை உரம்",
        "composition": "1.5% N, 1.0% P2O5, 1.5% K2O, rich in humic acids and beneficial microflora",
        "tamil_composition": "1.5% தழைச்சத்து, 1.0% மணிச்சத்து, 1.5% சாம்பல்ச்சத்து, நுண்ணுயிர்கள் நிறைந்தது",
        "recommended_dosage_per_acre": "1000 - 2000 kg",
        "application_stage": "Basal soil application during last plowing",
        "tamil_application_stage": "கடைசி உழவின் போது அடியுரமாக இடவும்",
        "benefits": "Improves soil water-holding capacity, microbial respiration, and root aeration.",
        "tamil_benefits": "மண்ணின் ஈரப்பதம் பிடிக்கும் திறன், நுண்ணுயிர் பெருக்கம் மற்றும் வேர் காற்றோட்டத்தை அதிகரிக்கிறது."
    },
    {
        "name": "Well-Decomposed Farmyard Manure (FYM)",
        "tamil_name": "மக்கிய தொழு உரம்",
        "category": "Organic",
        "tamil_category": "இயற்கை உரம்",
        "composition": "0.5% N, 0.2% P2O5, 0.5% K2O + rich organic carbon",
        "tamil_composition": "0.5% தழைச்சத்து, 0.2% மணிச்சத்து, 0.5% சாம்பல்ச்சத்து + அங்கக கரிமச்சத்து",
        "recommended_dosage_per_acre": "4000 - 5000 kg",
        "application_stage": "Spread evenly 15 days before sowing",
        "tamil_application_stage": "விதைப்பதற்கு 15 நாட்களுக்கு முன் சீராக பரப்பி உழவும்",
        "benefits": "Restores soil structure, buffers soil pH, enhances CEC (Cation Exchange Capacity).",
        "tamil_benefits": "மண் அமைப்பை மேம்படுத்துகிறது, கார-அமிலத்தன்மையை சமன்செய்கிறது."
    },
    {
        "name": "Neem Cake",
        "tamil_name": "வேப்பம்பிண்ணாக்கு",
        "category": "Organic & Bio-pesticide",
        "tamil_category": "இயற்கை உரம் மற்றும் பூச்சி விரட்டி",
        "composition": "5.0% N, 1.0% P, 1.5% K, contains Azadirachtin",
        "tamil_composition": "5.0% தழைச்சத்து, 1.0% மணிச்சத்து, 1.5% சாம்பல்ச்சத்து, அசாடிராக்டின் நிறைந்தது",
        "recommended_dosage_per_acre": "100 - 150 kg",
        "application_stage": "Basal application in planting furrows",
        "tamil_application_stage": "விதை சால் அல்லது நடவு குழிகளில் அடியுரமாக",
        "benefits": "Acts as natural nitrification inhibitor (slows N loss) and controls root-knot nematodes and termites.",
        "tamil_benefits": "தழைச்சத்து ஆவியாவதைத் தடுக்கிறது, வேர்ப்புழு மற்றும் கரையான் தாக்குதலைக் கட்டுப்படுத்துகிறது."
    },
    {
        "name": "Panchagavya (Fermented Cow Biostimulant)",
        "tamil_name": "பஞ்சகவ்யா",
        "category": "Liquid Organic Formulation",
        "tamil_category": "திரவ இயற்கை ஊக்கி",
        "composition": "Lactic acid bacteria, yeast, actinomycetes, gibberellins, auxins",
        "tamil_composition": "நன்மை செய்யும் நுண்ணுயிரிகள், வளர்ச்சி ஊக்கிகள் நிறைந்தது",
        "recommended_dosage_per_acre": "3% foliar spray (30 ml per liter of water) or 5 liters via irrigation",
        "application_stage": "Foliar spray at 15-day intervals during vegetative and flowering stages",
        "tamil_application_stage": "பயிர் வளர்ச்சி மற்றும் பூக்கும் பருவங்களில் 15 நாட்கள் இடைவெளியில் தெளிக்கவும்",
        "benefits": "Triggers plant immune defence, stimulates branching, extends flowering longevity.",
        "tamil_benefits": "பயிரின் நோய் எதிர்ப்புச் சக்தியை அதிகரிக்கிறது, பக்கக் கிளைகளை தூண்டுகிறது."
    }
]

BIOFERTILIZERS = [
    {
        "name": "Azospirillum / Azotobacter",
        "tamil_name": "அசோஸ்பைரில்லம் / அசோட்டோபாக்டர்",
        "category": "Biofertilizer (N-Fixer)",
        "tamil_category": "உயிரி உரம் (தழைச்சத்து நிலைநிறுத்தி)",
        "target_nutrient": "Nitrogen (Atmospheric N fixation: 20-30 kg N/ha)",
        "tamil_target_nutrient": "காற்றில் உள்ள தழைச்சத்தை நிலைநிறுத்துகிறது (20-30 கிலோ/எக்டர்)",
        "recommended_dosage_per_acre": "2 kg powder or 500 ml liquid culture mixed with 50 kg FYM or seed treatment",
        "tamil_dosage": "2 கிலோ அல்லது 500 மி.லி திரவத்தை 50 கிலோ தொழு உரத்துடன் கலந்து இடவும்",
        "application_stage": "Seed treatment / Seedling root dip / Soil application",
        "tamil_stage": "விதை நேர்த்தி / நாற்று நனைத்தல் / நிலத்தில் இடுதல்"
    },
    {
        "name": "Phosphobacteria (PSB - Bacillus megaterium)",
        "tamil_name": "பாஸ்போபாக்டீரியா (மணிச்சத்து கரைக்கும் பாக்டீரியா)",
        "category": "Biofertilizer (P-Solubilizer)",
        "tamil_category": "உயிரி உரம் (மணிச்சத்து கரைப்பான்)",
        "target_nutrient": "Phosphorus (Converts fixed insoluble tricalcium phosphate into plant-available orthophosphate)",
        "tamil_target_nutrient": "மண்ணில் கரையாமல் உள்ள மணிச்சத்தைக் கரைத்து பயிருக்குக் கிடைக்கச் செய்கிறது",
        "recommended_dosage_per_acre": "2 kg powder or 500 ml liquid culture per acre",
        "tamil_dosage": "எக்கருக்கு 2 கிலோ அல்லது 500 மி.லி",
        "application_stage": "Soil application with organic manure",
        "tamil_stage": "இயற்கை உரத்துடன் கலந்து நிலத்தில் இடுதல்"
    },
    {
        "name": "Potash Mobilizing Bacteria (KSB - Frateuria aurantia)",
        "tamil_name": "பொட்டாஷ் கரைக்கும் பாக்டீரியா (KSB)",
        "category": "Biofertilizer (K-Mobilizer)",
        "tamil_category": "உயிரி உரம் (சாம்பல்சத்து இயக்கி)",
        "target_nutrient": "Potassium (Mobilizes bound soil silicates and feldspars)",
        "tamil_target_nutrient": "மண்ணில் பிணைக்கப்பட்டுள்ள சாம்பல்சத்தை எளிதாகக் கிடைக்கச் செய்கிறது",
        "recommended_dosage_per_acre": "2 kg powder or 500 ml liquid culture per acre",
        "tamil_dosage": "எக்கருக்கு 2 கிலோ அல்லது 500 மி.லி",
        "application_stage": "Soil application during basal or early vegetative stage",
        "tamil_stage": "அடி உரமாக அல்லது தொடக்கப் பயிர் பருவத்தில் இடவும்"
    },
    {
        "name": "Trichoderma viride",
        "tamil_name": "ட்ரைக்கோடெர்மா விரிடி",
        "category": "Bio-fungicide & Root Health",
        "tamil_category": "உயிரியல் பூஞ்சாணக் கொல்லி",
        "target_nutrient": "Suppresses soil-borne pathogens (Fusarium, Rhizoctonia, Pythium root rots)",
        "tamil_target_nutrient": "வேர் அழுகல் மற்றும் வாடல் நோய்க் காரணிகளை அழிக்கிறது",
        "recommended_dosage_per_acre": "2.5 kg mixed with 100 kg farmyard manure, incubated for 7 days before application",
        "tamil_dosage": "2.5 கிலோவை 100 கிலோ தொழு உரத்துடன் கலந்து 7 நாட்கள் நிழலில் வைத்து பின்னர் இடவும்",
        "application_stage": "Basal soil application before planting",
        "tamil_stage": "விதைப்பதற்கு முன் நிலத்தில் இடுதல்"
    }
]
