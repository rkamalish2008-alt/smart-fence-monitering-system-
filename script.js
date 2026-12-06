/**
 * Smart Agriculture Electric Fence Monitoring System 🌾⚡3D
 * JavaScript Dashboard Engine — CAD 6-Strand 3D Isometric Fence Engine, Web Audio Siren, Mobile Owner Auth, AI Camera Vision & AgriShield AI Assistant
 */

document.addEventListener('DOMContentLoaded', () => {

  // Security & Automated Dispatch Channels
  const SECURITY_CHANNELS = [
    'Central Security Console',
    'Perimeter Siren Grid',
    'Field Operations Desk',
    'Auto-Trip Power Circuit'
  ];

  function getDispatchTargets() {
    return 'Central Security Console, Field Perimeter Sirens & Operations Desk';
  }

  // --- Initial System State ---
  const state = {
    currentLang: 'en',
    voltage: 5.2, // in kV
    fenceStatus: 'ACTIVE',
    highVoltageCount: 0,
    breakerOpen: false,
    forcedRisk: 'AUTO',
    animalIntrusion: null,
    logHistory: [],
    touchObject: null, // null, 'branch', 'animal', 'metal'
    soundEnabled: true,
    sirenActive: false,
    aiVoiceEnabled: true,
    mobileAuth: {
      isLoggedIn: localStorage.getItem('agrishield_mobile_logged') !== 'false',
      phone: localStorage.getItem('agrishield_mobile_phone') || '7305947022',
      ownerName: localStorage.getItem('agrishield_mobile_name') || 'Kamalish R',
      role: localStorage.getItem('agrishield_mobile_role') || 'Primary Farm Owner'
    }
  };

  // --- Translation Dictionary (English, Tamil, Hindi) ---
  const translations = {
    en: {
      txtTitle: "Smart Electric Fence Monitoring System",
      txtSubtitle: "IoT & AI-Powered Agricultural Perimeter Security",
      txtSecurityTitle: "Perimeter Security & Automated Deterrent Grid:",
      txtSecuritySub: "Real-time telemetry, automated acoustic deterrent sirens & high-voltage surge protection online across all 4 field zones.",
      txtControlsTitle: "Simulation Controls",
      txtControlsDesc: "Click buttons below to simulate different real-world field conditions and trigger automated AI actions.",
      txtBtnNormal: "Normal Voltage",
      txtBtnHigh: "High Voltage",
      txtBtnDangerous: "Dangerous Voltage",
      txtBtnAnimal: "Simulate Animal Detection",
      txtBtnSendAlert: "Broadcast Emergency Alert",
      txtBtnReset: "Reset System",
      txtAiAssistantTitle: "AgriShield AI Assistant 🌾",
      txtAiCamBtn: "AI Field Cameras",
      
      txtFenceCardTitle: "Fence Status",
      lblBreaker: "Breaker Circuit:",
      lblPowerSource: "Power Source:",
      valPowerSource: "Solar + Hybrid Battery",
      lblPulseRate: "Pulse Rate:",

      txtVoltageCardTitle: "Current Voltage",
      lblSafeRange: "Safe Range:",
      lblCurrentCondition: "Current Condition:",
      
      txtAnimalCardTitle: "Animal Intrusion Detection",
      txtNoIntrusionTitle: "No Intrusion Detected",
      txtNoIntrusionSub: "Perimeter motion sensors active",
      notifStatusPill: "🚨 Alert Dispatched to Security Console",

      txtAiCardTitle: "AI Monitoring Insight",
      lblAnomalyScore: "Anomaly Score",
      lblPredictiveStatus: "Predictive Status",

      txtHoiwTitle: "How It Works — Automated System Workflow",
      txtHoiwDesc: "End-to-end intelligent closed-loop security workflow from field sensors to security dispatch.",
      txtStep1Title: "Sensor Monitoring",
      txtStep1Desc: "Voltage sensors & perimeter motion detectors measure fence status continuously.",
      txtStep2Title: "AI Analysis",
      txtStep2Desc: "Real-time logic evaluates voltage trends & intrusion signals for anomalies.",
      txtStep3Title: "Detection Phase",
      txtStep3Desc: "Identifies voltage spikes (High/Dangerous) or animal species & zone contact.",
      txtStep4Title: "Warning Level",
      txtStep4Desc: "Classifies severity (Warning 1, Warning 2, or Danger state).",
      txtStep5Title: "Emergency Broadcast",
      txtStep5Desc: "Dispatches instant alert telemetry directly to central security & field deterrent sirens.",
      txtStep6Title: "Safety Action",
      txtStep6Desc: "Automated power cut-off on dangerous surge to protect lives & equipment.",

      txtNotifTitle: "Notification History Log",
      txtNotifDesc: "Live log of automated telemetry and security alerts dispatched across the farm network.",
      btnClearLog: "Clear History",
      thTimestamp: "Timestamp",
      thCategory: "Category",
      thDetails: "Log Details",
      thRecipient: "Dispatched To",
      thStatus: "Status",
      txtFooter: "Smart Electric Fence Monitoring System © 2026 — Agricultural IoT & AI Security Demo Project",

      // Status Badges & Terms
      sysActive: "SYSTEM ACTIVE",
      sysWarn1: "WARNING 1 - HIGH VOLTAGE",
      sysWarn2: "WARNING 2 - SUSTAINED HIGH VOLTAGE",
      sysDanger: "DANGER - POWER OFF",

      fenceActive: "ACTIVE 🟢",
      fenceWarn1: "WARNING 1 🟡",
      fenceWarn2: "WARNING 2 🟠",
      fenceOff: "POWER OFF 🔴",

      fenceDescActive: "Perimeter energized and actively protecting field.",
      fenceDescWarn1: "High voltage surge detected! Monitoring for continuous surge.",
      fenceDescWarn2: "Persistent high voltage! Risk of wire breakdown or arcing.",
      fenceDescOff: "Fence circuit tripped! Emergency auto shutdown activated.",

      breakerClosed: "CLOSED (Connected)",
      breakerClosedMon: "CLOSED (Monitoring)",
      breakerClosedAlert: "CLOSED (Alert Mode)",
      breakerOpen: "OPEN (Disconnected)",

      pulseNormal: "1.2 Hz (Standard)",
      pulseFast: "1.5 Hz (Fast Pulse)",
      pulseOff: "0.0 Hz (Disabled)",

      badgeNormal: "NORMAL",
      badgeElevated: "ELEVATED",
      badgeSustained: "SUSTAINED HIGH",
      badgePowerCut: "POWER CUT",

      condNormal: "Optimal Operational Level (4.5 - 6.0 kV)",
      condElevated: "Above Safe Threshold (7.5+ kV)",
      condSustained: "Critical Surge Level (8.5+ kV)",
      condDanger: "Dangerous Surge Tripped Circuit Breaker (0.0 kV)",

      indActive: "ACTIVE",
      indWarn1: "WARNING 1",
      indWarn2: "WARNING 2",
      indOff: "POWER OFF",
      indClear: "CLEAR",
      indAlert: "INTRUSION ALERT",

      riskLow: "LOW RISK",
      riskMed: "MEDIUM RISK",
      riskHigh: "HIGH RISK",
      riskCrit: "CRITICAL RISK",

      // Safety Alerts
      alertNormalTitle: "System Operating Normally",
      alertNormalMsg: "Fence perimeter is secure (5.2 kV). Monitored live by Central Security Console.",

      alertWarn1Title: "WARNING 1: High Voltage Detected!",
      alertWarn1Msg: "Voltage elevated to 7.8 kV! Automated alert logged and dispatched to Central Security Console.",

      alertWarn2Title: "WARNING 2: Voltage Remains High!",
      alertWarn2Msg: "Persistent overvoltage (8.8 kV)! High-priority alarm siren dispatched to Field Perimeter Units.",

      alertDangerTitle: "DANGER: Fence Power Automatically Turned OFF!",
      alertDangerMsg: "Dangerous voltage surge (>10 kV)! Emergency cut-off & critical alert broadcast to Farm Control Station.",

      alertResetTitle: "System Reset Successful",
      alertResetMsg: "All alerts cleared. Power restored to 5.2 kV. Reset status synchronized with Control Terminal."
    },

    ta: {
      txtTitle: "ஸ்மார்ட் மின்சார வேலி கண்காணிப்பு அமைப்பு",
      txtSubtitle: "IoT மற்றும் AI அடிப்படையிலான விவசாய சுற்றளவு பாதுகாப்பு",
      txtSecurityTitle: "சுற்றளவு பாதுகாப்பு மற்றும் தானியங்கி எச்சரிக்கை கட்டமைப்பு:",
      txtSecuritySub: "நிகழ்நேர அளவீடு, தானியங்கி சைரன்கள் மற்றும் உயர் மின்னழுத்த எழுச்சி பாதுகாப்பு 4 மண்டலங்களிலும் இயங்குகிறது.",
      txtControlsTitle: "உருவகப்படுத்துதல் கட்டுப்பாடுகள்",
      txtControlsDesc: "வெவ்வேறு உண்மையான கள நிலைமைகளை உருவகப்படுத்த கீழே உள்ள பொத்தான்களைக் கிளிக் செய்க.",
      txtBtnNormal: "சாதாரண மின்னழுத்தம்",
      txtBtnHigh: "அதிக மின்னழுத்தம்",
      txtBtnDangerous: "ஆபத்தான மின்னழுத்தம்",
      txtBtnAnimal: "விலங்கு கண்டறிதலை உருவகப்படுத்து",
      txtBtnSendAlert: "அவசர எச்சரிக்கை ஒளிபரப்பு",
      txtBtnReset: "அமைப்பை மீட்டமை",
      txtAiAssistantTitle: "அக்ரிஷீல்ட் AI உதவியாளர் 🌾",
      txtAiCamBtn: "AI கண்காணிப்பு கேமரா",

      txtFenceCardTitle: "வேலி நிலை",
      lblBreaker: "பிரேக்கர் மின்சுற்று:",
      lblPowerSource: "மின் மூலம்:",
      valPowerSource: "சோலார் + கலப்பின பேட்டரி",
      lblPulseRate: "பல்ஸ் வீதம்:",

      txtVoltageCardTitle: "தற்போதைய மின்னழுத்தம்",
      lblSafeRange: "பாதுகாப்பான அளவு:",
      lblCurrentCondition: "தற்போதைய நிலை:",

      txtAnimalCardTitle: "விலங்கு ஊடுருவல் கண்டறிதல்",
      txtNoIntrusionTitle: "ஊடுருவல் எதுவும் கண்டறியப்படவில்லை",
      txtNoIntrusionSub: "சுற்றளவு இயக்க உணரிககள் இயங்குகின்றன",
      notifStatusPill: "🚨 மத்திய பாதுகாப்பு நிலையத்திற்கு எச்சரிக்கை அனுப்பப்பட்டது",

      txtAiCardTitle: "AI கண்காணிப்பு நுண்ணறிவு",
      lblAnomalyScore: "ஒழுங்கீன அளவு",
      lblPredictiveStatus: "முன்கணிப்பு நிலை",

      txtHoiwTitle: "எவ்வாறு செயல்படுகிறது — தானியங்கி பணிப்பாய்வு",
      txtHoiwDesc: "உணரிகளிலிருந்து பாதுகாப்பு கட்டுப்பாட்டு அறைக்கு நேரடியாக எச்சரிக்கை அனுப்பும் பாதுகாப்பு பணிப்பாய்வு.",
      txtStep1Title: "உணரி கண்காணிப்பு",
      txtStep1Desc: "மின்னழுத்த உணரிகளும் இயக்க உணரிகளும் வேலியை தொடர்ந்து கண்காணிக்கின்றன.",
      txtStep2Title: "AI பகுப்பாய்வு",
      txtStep2Desc: "நேரடி தர்க்கம் மின்னழுத்த போக்குகள் மற்றும் சிக்னல்களை பகுப்பாய்வு செய்கிறது.",
      txtStep3Title: "கண்டறிதல் நிலை",
      txtStep3Desc: "மின்னழுத்த ஸ்பைக்குகள் அல்லது விலங்கு ஊடுருவலை அடையாளம் காண்கிறது.",
      txtStep4Title: "எச்சரிக்கை நிலை",
      txtStep4Desc: "தீவிரத்தை வகைப்படுத்துகிறது (எச்சரிக்கை 1, எச்சரிக்கை 2, அல்லது ஆபத்து).",
      txtStep5Title: "அவசர ஒளிபரப்பு",
      txtStep5Desc: "பாதுகாப்பு கட்டுப்பாட்டு அறை மற்றும் கள சைரன்களுக்கு நேரடி எச்சரிக்கை அனுப்புகிறது.",
      txtStep6Title: "பாதுகாப்பு நடவடிக்கை",
      txtStep6Desc: "ஆபத்தான உயர் மின்னழுத்தத்தில் தானாகவே மின்சாரம் துண்டிக்கப்படுகிறது.",

      txtNotifTitle: "அறிவிப்பு வரலாற்று பதிவு",
      txtNotifDesc: "பாதுகாப்பு நெட்வொர்க்கில் அனுப்பப்பட்ட தானியங்கி அறிவிப்புகளின் நேரடி பதிவு.",
      btnClearLog: "வரலாற்றை அழி",
      thTimestamp: "நேரம்",
      thCategory: "வகை",
      thDetails: "பதிவு விவரங்கள்",
      thRecipient: "பெறுநர் அமைப்பு",
      thStatus: "நிலை",
      txtFooter: "ஸ்மார்ட் மின்சார வேலி கண்காணிப்பு அமைப்பு © 2026 — விவசாய IoT & AI பாதுகாப்பு திட்ட டெமோ",

      // Status Badges & Terms
      sysActive: "அமைப்பு இயங்குகிறது",
      sysWarn1: "எச்சரிக்கை 1 - அதிக மின்னழுத்தம்",
      sysWarn2: "எச்சரிக்கை 2 - நீடித்த அதிக மின்னழுத்தம்",
      sysDanger: "ஆபத்து - மின்சாரம் துண்டிக்கப்பட்டது",

      fenceActive: "இயங்குகிறது 🟢",
      fenceWarn1: "எச்சரிக்கை 1 🟡",
      fenceWarn2: "எச்சரிக்கை 2 🟠",
      fenceOff: "மின்சாரம் ஆஃப் 🔴",

      fenceDescActive: "வேலி மின்மயமாக்கப்பட்டு நிலத்தைப் பாதுகாக்கிறது.",
      fenceDescWarn1: "அதிக மின்னழுத்த எழுச்சி கண்டறியப்பட்டது!",
      fenceDescWarn2: "தொடர்ச்சியான அதிக மின்னழுத்தம்! கம்பி சேதமடையும் அபாயம்.",
      fenceDescOff: "மின்சுற்று துண்டிக்கப்பட்டது! அவசர தானியங்கி பணிநிறுத்தம்.",

      breakerClosed: "மூடியது (இணைக்கப்பட்டது)",
      breakerClosedMon: "மூடியது (கண்காணிப்பு)",
      breakerClosedAlert: "மூடியது (எச்சரிக்கை நிலை)",
      breakerOpen: "திறந்தது (துண்டிக்கப்பட்டது)",

      pulseNormal: "1.2 Hz (சாதாரண)",
      pulseFast: "1.5 Hz (வேகமான பல்ஸ்)",
      pulseOff: "0.0 Hz (செயலிழக்கப்பட்டது)",

      badgeNormal: "சாதாரண",
      badgeElevated: "அதிகரித்தது",
      badgeSustained: "நீடித்த அதிக",
      badgePowerCut: "மின் துண்டிப்பு",

      condNormal: "சிறந்த செயல்பாட்டு நிலை (4.5 - 6.0 kV)",
      condElevated: "பாதுகாப்பான வரம்பிற்கு மேல் (7.5+ kV)",
      condSustained: "முக்கியமான எழுச்சி நிலை (8.5+ kV)",
      condDanger: "ஆபத்தான மின் எழுச்சியால் பிரேக்கர் துண்டிக்கப்பட்டது (0.0 kV)",

      indActive: "இயங்குகிறது",
      indWarn1: "எச்சரிக்கை 1",
      indWarn2: "எச்சரிக்கை 2",
      indOff: "மின்சாரம் ஆஃப்",
      indClear: "தெளிவானது",
      indAlert: "ஊடுருவல் எச்சரிக்கை",

      riskLow: "குறைந்த அபாயம்",
      riskMed: "மிதமான அபாயம்",
      riskHigh: "அதிக அபாயம்",
      riskCrit: "மிக முக்கியமான அபாயம்",

      // Safety Alerts
      alertNormalTitle: "அமைப்பு சாதாரணமாக இயங்குகிறது",
      alertNormalMsg: "வேலி சுற்றளவு பாதுகாப்பாக உள்ளது (5.2 kV). மத்திய பாதுகாப்பு பிரிவு கண்காணிக்கிறது.",

      alertWarn1Title: "எச்சரிக்கை 1: அதிக மின்னழுத்தம் கண்டறியப்பட்டது!",
      alertWarn1Msg: "மின்னழுத்தம் 7.8 kV ஆக உயர்ந்துள்ளது! மத்திய கட்டுப்பாட்டு அறைக்கு எச்சரிக்கை அனுப்பப்பட்டது.",

      alertWarn2Title: "எச்சரிக்கை 2: மின்னழுத்தம் தொடர்ந்து அதிகமாக உள்ளது!",
      alertWarn2Msg: "நீடித்த அதிக மின்னழுத்தம் (8.8 kV)! களப் பாதுகாப்பு நிலையத்திற்கு சைரன் அழைப்பு அனுப்பப்பட்டது.",

      alertDangerTitle: "ஆபத்து: வேலி மின்சாரம் தானாகவே துண்டிக்கப்பட்டது!",
      alertDangerMsg: "ஆபத்தான மின்னழுத்த எழுச்சி (>10 kV)! அவசர மின் துண்டிப்பு செய்யப்பட்டு கட்டுப்பாட்டு அறைக்கு எச்சரிக்கை அனுப்பப்பட்டது.",

      alertResetTitle: "அமைப்பு வெற்றிகரமாக மீட்டமைக்கப்பட்டது",
      alertResetMsg: "அனைத்து எச்சரிக்கைகளும் அழிக்கப்பட்டன. மின்சாரம் மீட்டமைக்கப்பட்டு கட்டுப்பாட்டு அறைக்கு தகவல் அனுப்பப்பட்டது."
    },

    hi: {
      txtTitle: "स्मार्ट इलेक्ट्रिक फेंस मॉनिटरिंग सिस्टम",
      txtSubtitle: "IoT और AI-आधारित कृषि परिधि सुरक्षा",
      txtSecurityTitle: "परिधि सुरक्षा एवं स्वचालित निवारक ग्रिड:",
      txtSecuritySub: "सभी 4 क्षेत्रों में रीयल-टाइम टेलीमेट्री, स्वचालित साइरन और उच्च वोल्टेज सर्ज सुरक्षा सक्रिय है।",
      txtControlsTitle: "सिमुलेशन नियंत्रण",
      txtControlsDesc: "विभिन्न वास्तविक क्षेत्र स्थितियों का अनुकरण करने के लिए नीचे दिए गए बटनों पर क्लिक करें।",
      txtBtnNormal: "सामान्य वोल्टेज",
      txtBtnHigh: "उच्च वोल्टेज",
      txtBtnDangerous: "खतरनाक वोल्टेज",
      txtBtnAnimal: "पशु पहचान सिमुलेट करें",
      txtBtnSendAlert: "आपातकालीन चेतावनी प्रसारित करें",
      txtBtnReset: "सिस्टम रीसेट करें",
      txtAiAssistantTitle: "एग्रीशील्ड AI सहायक 🌾",
      txtAiCamBtn: "एआई फील्ड कैमरा",

      txtFenceCardTitle: "फेंस की स्थिति",
      lblBreaker: "ब्रेकर सर्किट:",
      lblPowerSource: "बिजली का स्रोत:",
      valPowerSource: "सौर + हाइब्रिड बैटरी",
      lblPulseRate: "पल्स दर:",

      txtVoltageCardTitle: "वर्तमान वोल्टेज",
      lblSafeRange: "सुरक्षित सीमा:",
      lblCurrentCondition: "वर्तमान स्थिति:",

      txtAnimalCardTitle: "पशु घुसपैठ पहचान",
      txtNoIntrusionTitle: "कोई घुसपैठ नहीं पाई गई",
      txtNoIntrusionSub: "परिधि गति सेंसर सक्रिय हैं",
      notifStatusPill: "🚨 सुरक्षा कंसोल को अलर्ट भेजा गया",

      txtAiCardTitle: "AI मॉनिटरिंग इनसाइट",
      lblAnomalyScore: "विसंगति स्कोर",
      lblPredictiveStatus: "भविष्यवाणयात्मक स्थिति",

      txtHoiwTitle: "यह कैसे काम करता है — स्वचालित सिस्टम कार्यप्रवाह",
      txtHoiwDesc: "फ़ील्ड सेंसर से सुरक्षा नियंत्रण कक्ष तक एंड-टू-एंड इंटेलिजेंट सुरक्षा कार्यप्रवाह।",
      txtStep1Title: "सेंसर मॉनिटरिंग",
      txtStep1Desc: "वोल्टेज सेंसर और मोशन डिटैक्टर लगातार फेंस की स्थिति को मापते हैं।",
      txtStep2Title: "AI विश्लेषण",
      txtStep2Desc: "रियल-टाइम लॉजिक विसंगतियों के लिए वोल्टेज रुझानों का मूल्यांकन करता है।",
      txtStep3Title: "पहचान चरण",
      txtStep3Desc: "वोल्टेज स्पाइक्स या जानवरों की प्रजातियों और ज़ोन संपर्क की पहचान करता है।",
      txtStep4Title: "चेतावनी स्तर",
      txtStep4Desc: "गंभीरता को वर्गीकृत करता है (चेतावनी 1, चेतावनी 2, या खतरा स्थिति)।",
      txtStep5Title: "आपातकालीन प्रसारण",
      txtStep5Desc: "केंद्रीय सुरक्षा और फील्ड साइरनों को सीधे आपातकालीन अलर्ट भेजता है।",
      txtStep6Title: "सुरक्षा कार्रवाई",
      txtStep6Desc: "खतरनाक वृद्धि पर स्वचालित बिजली कटौती जान और माल की सुरक्षा करती है।",

      txtNotifTitle: "अधिसूचना इतिहास लॉग",
      txtNotifDesc: "सुरक्षा नेटवर्क पर भेजी गई स्वचालित सूचनाओं का लाइव लॉग।",
      btnClearLog: "इतिहास साफ़ करें",
      thTimestamp: "समय",
      thCategory: "श्रेणी",
      thDetails: "लॉग विवरण",
      thRecipient: "प्राप्तकर्ता प्रणाली",
      thStatus: "स्थिति",
      txtFooter: "स्मार्ट इलेक्ट्रिक फेंस मॉनिटरिंग सिस्टम © 2026 — कृषि IoT और AI सुरक्षा डेमो प्रोजेक्ट",

      // Status Badges & Terms
      sysActive: "सिस्टम सक्रिय",
      sysWarn1: "चेतावनी 1 - उच्च वोल्टेज",
      sysWarn2: "चेतावनी 2 - लगातार उच्च वोल्टेज",
      sysDanger: "खतरा - पावर बंद",

      fenceActive: "सक्रिय 🟢",
      fenceWarn1: "चेतावनी 1 🟡",
      fenceWarn2: "चेतावनी 2 🟠",
      fenceOff: "पावर बंद 🔴",

      fenceDescActive: "फेंस सक्रिय है और खेत की रक्षा कर रही है।",
      fenceDescWarn1: "उच्च वोल्टेज वृद्धि का पता चला! निरंतर निगरानी जारी है।",
      fenceDescWarn2: "लगातार उच्च वोल्टेज! तार खराब होने या आर्किंग का खतरा।",
      fenceDescOff: "फेंस सर्किट ट्रिप हो गया! आपातकालीन ऑटो शटडाउन सक्रिय।",

      breakerClosed: "बंद (कनेक्टेड)",
      breakerClosedMon: "बंद (मॉनिटरिंग)",
      breakerClosedAlert: "बंद (अलर्ट मोड)",
      breakerOpen: "खुला (डिस्कनेक्ट किया गया)",

      pulseNormal: "1.2 Hz (मानक)",
      pulseFast: "1.5 Hz (तेज़ पल्स)",
      pulseOff: "0.0 Hz (अक्षम)",

      badgeNormal: "सामान्य",
      badgeElevated: "बढ़ा हुआ",
      badgeSustained: "लगातार उच्च",
      badgePowerCut: "बिजली कटौती",

      condNormal: "इष्टतम परिचालन स्तर (4.5 - 6.0 kV)",
      condElevated: "सुरक्षित सीमा से ऊपर (7.5+ kV)",
      condSustained: "गंभीर वृद्धि स्तर (8.5+ kV)",
      condDanger: "खतरनाक सर्ज से सर्किट ब्रेकर ट्रिप हुआ (0.0 kV)",

      indActive: "सक्रिय",
      indWarn1: "चेतावनी 1",
      indWarn2: "चेतावनी 2",
      indOff: "पावर बंद",
      indClear: "स्पष्ट",
      indAlert: "घुसपैठ की चेतावनी",

      riskLow: "कम जोखिम",
      riskMed: "मध्यम जोखिम",
      riskHigh: "उच्च जोखिम",
      riskCrit: "गंभीर जोखिम",

      // Safety Alerts
      alertNormalTitle: "सिस्टम सामान्य रूप से काम कर रहा है",
      alertNormalMsg: "फेंस परिधि सुरक्षित है (5.2 kV)। केंद्रीय सुरक्षा नियंत्रण द्वारा निगरानी जारी है।",

      alertWarn1Title: "चेतावनी 1: उच्च वोल्टेज का पता चला!",
      alertWarn1Msg: "वोल्टेज 7.8 kV तक बढ़ गया! केंद्रीय सुरक्षा नियंत्रण कक्ष को अलर्ट भेजा गया।",

      alertWarn2Title: "चेतावनी 2: वोल्टेज लगातार उच्च बना हुआ है!",
      alertWarn2Msg: "लगातार ओवरवोल्टेज (8.8 kV)! फील्ड सुरक्षा स्टेशन पर साइरन अलर्ट भेजा गया।",

      alertDangerTitle: "खतरा: फेंस पावर अपने आप बंद हो गई!",
      alertDangerMsg: "खतरनाक वोल्टेज सर्ज (>10 kV)! आपातकालीन पावर कटौती और नियंत्रण कक्ष को अलर्ट भेजा गया।",

      alertResetTitle: "सिस्टम रीसेट सफल रहा",
      alertResetMsg: "सभी अलर्ट साफ़ हो गए। पावर बहाल हो गई और नियंत्रण कक्ष को सूचना भेजी गई।"
    }
  };

  // Multilingual Animal Presets
  const animalsList = {
    en: [
      { type: 'Wild Boar 🐗', zone: 'Field Zone 2 (East Orchard)', avatar: '🐗' },
      { type: 'Wild Elephant 🐘', zone: 'Field Zone 1 (North Perimeter)', avatar: '🐘' },
      { type: 'Spotted Deer 🦌', zone: 'Field Zone 3 (South Crop Field)', avatar: '🦌' },
      { type: 'Stray Cattle 🐄', zone: 'Field Zone 4 (West Gate)', avatar: '🐄' },
      { type: 'Langur Monkey 🐒', zone: 'Field Zone 2 (North-East Fence)', avatar: '🐒' }
    ],
    ta: [
      { type: 'காட்டுப்பன்றி 🐗', zone: 'புலம் மண்டலம் 2 (கிழக்கு தோட்டம்)', avatar: '🐗' },
      { type: 'காட்டு யானை 🐘', zone: 'புலம் மண்டலம் 1 (வடக்கு எல்லை)', avatar: '🐘' },
      { type: 'புள்ளி மான் 🦌', zone: 'புலம் மண்டலம் 3 (தெற்கு பயிர் நிலம்)', avatar: '🦌' },
      { type: 'மாடு 🐄', zone: 'புலம் மண்டலம் 4 (மேற்கு வாயில்)', avatar: '🐄' },
      { type: 'குரங்கு 🐒', zone: 'புலம் மண்டலம் 2 (வடகிழக்கு வேலி)', avatar: '🐒' }
    ],
    hi: [
      { type: 'जंगली सूअर 🐗', zone: 'फील्ड ज़ोन 2 (पूर्वी बाग)', avatar: '🐗' },
      { type: 'जंगली हाथी 🐘', zone: 'फील्ड ज़ोन 1 (उत्तरी परिधि)', avatar: '🐘' },
      { type: 'चित्तीदार हिरण 🦌', zone: 'फील्ड ज़ोन 3 (दक्षिणी फसल क्षेत्र)', avatar: '🦌' },
      { type: 'आवारा मवेशी 🐄', zone: 'फील्ड ज़ोन 4 (पश्चिमी गेट)', avatar: '🐄' },
      { type: 'लंगूर बंदर 🐒', zone: 'फील्ड ज़ोन 2 (उत्तर-पूर्वी फेंस)', avatar: '🐒' }
    ]
  };

  // --- Web Audio API Siren Synthesizer ---
  let audioCtx = null;
  let sirenOsc = null;
  let sirenGain = null;
  let sirenInterval = null;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function startSirenSound() {
    if (!state.soundEnabled) return;
    initAudio();
    if (!audioCtx) return;
    if (state.sirenActive) return;

    try {
      sirenOsc = audioCtx.createOscillator();
      sirenGain = audioCtx.createGain();

      sirenOsc.type = 'sawtooth';
      sirenOsc.frequency.setValueAtTime(800, audioCtx.currentTime);

      sirenGain.gain.setValueAtTime(0.12, audioCtx.currentTime);

      sirenOsc.connect(sirenGain);
      sirenGain.connect(audioCtx.destination);

      sirenOsc.start();
      state.sirenActive = true;

      let freqUp = true;
      sirenInterval = setInterval(() => {
        if (!sirenOsc || !audioCtx) return;
        const now = audioCtx.currentTime;
        if (freqUp) {
          sirenOsc.frequency.linearRampToValueAtTime(1200, now + 0.25);
        } else {
          sirenOsc.frequency.linearRampToValueAtTime(800, now + 0.25);
        }
        freqUp = !freqUp;
      }, 300);
    } catch (e) {
      console.warn("Audio Context init error:", e);
    }
  }

  function stopSirenSound() {
    if (sirenInterval) {
      clearInterval(sirenInterval);
      sirenInterval = null;
    }
    if (sirenOsc) {
      try {
        sirenOsc.stop();
        sirenOsc.disconnect();
      } catch (e) {}
      sirenOsc = null;
    }
    if (sirenGain) {
      try {
        sirenGain.disconnect();
      } catch (e) {}
      sirenGain = null;
    }
    state.sirenActive = false;
  }

  // --- Sound Toggle Button Listener ---
  const btnToggleSound = document.getElementById('btnToggleSound');
  const alarmSirenOverlay = document.getElementById('alarmSirenOverlay');

  if (btnToggleSound) {
    btnToggleSound.addEventListener('click', () => {
      initAudio();
      state.soundEnabled = !state.soundEnabled;
      if (state.soundEnabled) {
        btnToggleSound.textContent = '🔊 Alarm Sound: ON';
        btnToggleSound.classList.remove('muted');
        if (state.touchObject || state.voltage > 8.0 || state.animalIntrusion) {
          startSirenSound();
        }
      } else {
        btnToggleSound.textContent = '🔇 Alarm Sound: OFF';
        btnToggleSound.classList.add('muted');
        stopSirenSound();
      }
    });
  }

  function updateSirenState() {
    const shouldAlarm = (state.touchObject !== null) || (state.animalIntrusion !== null) || (state.voltage > 8.0);
    
    if (shouldAlarm) {
      if (alarmSirenOverlay) alarmSirenOverlay.classList.remove('hidden');
      startSirenSound();
    } else {
      if (alarmSirenOverlay) alarmSirenOverlay.classList.add('hidden');
      stopSirenSound();
    }
  }

  // --- DOM Elements ---
  const langSelect = document.getElementById('langSelect');
  const liveClockEl = document.getElementById('liveClock');
  const globalStatusBadge = document.getElementById('globalStatusBadge');
  const globalStatusText = document.getElementById('globalStatusText');

  // Header Buttons
  const btnOpenAiChatHeader = document.getElementById('btnOpenAiChatHeader');

  // Mobile Login & Control Auth Elements
  const mobileLoginWidget = document.getElementById('mobileLoginWidget');
  const btnOpenMobileAuthModal = document.getElementById('btnOpenMobileAuthModal');
  const txtMobileAuthStatus = document.getElementById('txtMobileAuthStatus');
  const hdrMobileNumberPill = document.getElementById('hdrMobileNumberPill');
  const btnDisconnectMobile = document.getElementById('btnDisconnectMobile');
  const pillMobileDispatch = document.getElementById('pillMobileDispatch');

  // Mobile Auth Modal Elements
  const mobileAuthModal = document.getElementById('mobileAuthModal');
  const btnCloseMobileAuthModalX = document.getElementById('btnCloseMobileAuthModalX');
  const btnCancelMobileAuth = document.getElementById('btnCancelMobileAuth');
  const mobileAuthForm = document.getElementById('mobileAuthForm');
  const inputMobileNumber = document.getElementById('inputMobileNumber');
  const inputOwnerName = document.getElementById('inputOwnerName');
  const selectMobileRole = document.getElementById('selectMobileRole');
  const mobileAuthFeedback = document.getElementById('mobileAuthFeedback');
  const presetChips = document.querySelectorAll('.preset-chip');

  // Simulated SMS Toast Notification Elements
  const mobileSmsToast = document.getElementById('mobileSmsToast');
  const toastTarget = document.getElementById('toastTarget');
  const toastTime = document.getElementById('toastTime');
  const toastMsgText = document.getElementById('toastMsgText');
  const btnCloseSmsToast = document.getElementById('btnCloseSmsToast');
  let smsToastTimer = null;

  // Simulation Buttons
  const btnNormal = document.getElementById('btnNormal');
  const btnHigh = document.getElementById('btnHigh');
  const btnDangerous = document.getElementById('btnDangerous');
  const btnAnimal = document.getElementById('btnAnimal');
  const btnSendAlertToAll = document.getElementById('btnSendAlertToAll');
  const btnReset = document.getElementById('btnReset');
  const btnClearLog = document.getElementById('btnClearLog');

  // Override Control Panel Elements
  const voltageSlider = document.getElementById('voltageSlider');
  const sliderValText = document.getElementById('sliderValText');
  const btnToggleBreaker = document.getElementById('btnToggleBreaker');
  const overrideRiskSelect = document.getElementById('overrideRiskSelect');
  const overrideModeTag = document.getElementById('overrideModeTag');

  // Touch / Push Test Buttons
  const btnTouchBranch = document.getElementById('btnTouchBranch');
  const btnTouchAnimal = document.getElementById('btnTouchAnimal');
  const btnTouchMetal = document.getElementById('btnTouchMetal');
  const btnTouchClear = document.getElementById('btnTouchClear');

  const btnPushBoar = document.getElementById('btnPushBoar');
  const btnPushBranch = document.getElementById('btnPushBranch');
  const btnPushMetal = document.getElementById('btnPushMetal');
  const btnPushClear = document.getElementById('btnPushClear');

  const view3dStatus = document.getElementById('view3dStatus');

  // Safety Alert Banner
  const safetyAlertBox = document.getElementById('safetyAlertBox');
  const safetyAlertIcon = document.getElementById('safetyAlertIcon');
  const safetyAlertTitle = document.getElementById('safetyAlertTitle');
  const safetyAlertMessage = document.getElementById('safetyAlertMessage');

  // Fence Status Card
  const fenceIndicator = document.getElementById('fenceIndicator');
  const fenceStatusTitle = document.getElementById('fenceStatusTitle');
  const fenceStatusDesc = document.getElementById('fenceStatusDesc');
  const breakerStatus = document.getElementById('breakerStatus');
  const pulseRate = document.getElementById('pulseRate');

  // Voltage Card
  const voltageValue = document.getElementById('voltageValue');
  const voltageBarFill = document.getElementById('voltageBarFill');
  const voltageStateBadge = document.getElementById('voltageStateBadge');
  const voltageConditionText = document.getElementById('voltageConditionText');

  // Animal Intrusion Card
  const animalIndicator = document.getElementById('animalIndicator');
  const noIntrusionView = document.getElementById('noIntrusionView');
  const intrusionView = document.getElementById('intrusionView');
  const animalAvatar = document.getElementById('animalAvatar');
  const animalType = document.getElementById('animalType');
  const animalZone = document.getElementById('animalZone');
  const animalTime = document.getElementById('animalTime');
  const animalVisualWrap = document.getElementById('animalVisualWrap');
  const animalCamTagText = document.getElementById('animalCamTagText');

  // AI Card
  const aiRiskBadge = document.getElementById('aiRiskBadge');
  const aiExplanation = document.getElementById('aiExplanation');
  const aiAnomalyScore = document.getElementById('aiAnomalyScore');
  const aiPredictiveStatus = document.getElementById('aiPredictiveStatus');

  // Workflow Steps
  const wfSteps = [
    document.getElementById('wfStep1'),
    document.getElementById('wfStep2'),
    document.getElementById('wfStep3'),
    document.getElementById('wfStep4'),
    document.getElementById('wfStep5'),
    document.getElementById('wfStep6')
  ];

  // Notification Log Body
  const notifLogBody = document.getElementById('notifLogBody');

  // --- AI ASSISTANT WIDGET DOM ELEMENTS ---
  const aiChatToggleBtn = document.getElementById('aiChatToggleBtn');
  const aiChatWindow = document.getElementById('aiChatWindow');
  const btnCloseAiChat = document.getElementById('btnCloseAiChat');
  const btnToggleAiVoice = document.getElementById('btnToggleAiVoice');
  const aiChatForm = document.getElementById('aiChatForm');
  const aiChatInput = document.getElementById('aiChatInput');
  const aiChatMessages = document.getElementById('aiChatMessages');
  const chipBtns = document.querySelectorAll('.chip-btn');

  // --- SQLite Database & Backend API Elements ---
  const dbStatusBadge = document.getElementById('dbStatusBadge');
  const dbDot = document.getElementById('dbDot');
  const txtDbStatus = document.getElementById('txtDbStatus');
  const dbSyncPill = document.getElementById('dbSyncPill');
  const dbInspectorModal = document.getElementById('dbInspectorModal');
  const btnCloseDbModalX = document.getElementById('btnCloseDbModalX');
  const btnCloseDbModal = document.getElementById('btnCloseDbModal');
  const btnRefreshDbStats = document.getElementById('btnRefreshDbStats');
  const dbFileVal = document.getElementById('dbFileVal');
  const dbLogCountVal = document.getElementById('dbLogCountVal');
  const dbDetectionsCountVal = document.getElementById('dbDetectionsCountVal');
  const dbSnapshotsCountVal = document.getElementById('dbSnapshotsCountVal');
  const dbSizeVal = document.getElementById('dbSizeVal');

  // API Base URL (auto-detects current origin or defaults to port 8001 / 8000)
  const API_BASE = window.location.protocol.startsWith('http')
    ? window.location.origin
    : 'http://localhost:8001';

  // SQLite Database REST Client
  const backendApi = {
    isOnline: false,

    async checkHealth() {
      try {
        const res = await fetch(`${API_BASE}/api/health`, { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        this.isOnline = true;
        updateDbBadge(true);
        return data;
      } catch (err) {
        this.isOnline = false;
        updateDbBadge(false);
        return null;
      }
    },

    async fetchStatus() {
      try {
        const res = await fetch(`${API_BASE}/api/status`, { cache: 'no-store' });
        if (!res.ok) return null;
        return await res.json();
      } catch (e) {
        return null;
      }
    },

    async saveStatus(patch) {
      try {
        const res = await fetch(`${API_BASE}/api/status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patch)
        });
        if (res.ok) updateDbBadge(true);
      } catch (e) {
        console.warn("Could not sync status to backend:", e);
      }
    },

    async fetchLogs(limit = 50) {
      try {
        const res = await fetch(`${API_BASE}/api/logs?limit=${limit}`, { cache: 'no-store' });
        if (!res.ok) return null;
        const data = await res.json();
        return data.logs || [];
      } catch (e) {
        return null;
      }
    },

    async saveLog(logItem) {
      try {
        const res = await fetch(`${API_BASE}/api/logs`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            timestamp: logItem.timestamp,
            category: logItem.category,
            details: logItem.details,
            recipient: logItem.recipient,
            status: logItem.status,
            tag_class: logItem.tagClass || 'tag-normal'
          })
        });
        if (res.ok) updateDbBadge(true);
      } catch (e) {
        console.warn("Could not write log to SQLite:", e);
      }
    },

    async clearLogs() {
      try {
        await fetch(`${API_BASE}/api/logs`, { method: 'DELETE' });
      } catch (e) {
        console.warn("Could not clear SQLite logs:", e);
      }
    },

    async fetchMobileAuth() {
      try {
        const res = await fetch(`${API_BASE}/api/mobile-auth`, { cache: 'no-store' });
        if (!res.ok) return null;
        return await res.json();
      } catch (e) {
        return null;
      }
    },

    async saveMobileLogin(phone, ownerName, role) {
      try {
        await fetch(`${API_BASE}/api/mobile-auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phone: phone,
            owner_name: ownerName,
            role: role
          })
        });
      } catch (e) {
        console.warn("Could not persist mobile auth:", e);
      }
    },

    async disconnectMobile() {
      try {
        await fetch(`${API_BASE}/api/mobile-auth/disconnect`, { method: 'POST' });
      } catch (e) {
        console.warn("Could not disconnect mobile in backend:", e);
      }
    },

    async recordCameraDetection(detection) {
      try {
        await fetch(`${API_BASE}/api/camera/detection`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(detection)
        });
      } catch (e) {
        console.warn("Could not persist camera detection:", e);
      }
    },

    async saveCameraSnapshot(channel, imageData) {
      try {
        await fetch(`${API_BASE}/api/camera/snapshot`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            camera_channel: channel,
            image_data: imageData,
            timestamp: getTimestamp()
          })
        });
      } catch (e) {
        console.warn("Could not save snapshot to SQLite:", e);
      }
    },

    async getDbStats() {
      try {
        const res = await fetch(`${API_BASE}/api/db/stats`, { cache: 'no-store' });
        if (!res.ok) return null;
        return await res.json();
      } catch (e) {
        return null;
      }
    }
  };

  function updateDbBadge(isOnline) {
    if (dbDot) {
      dbDot.className = isOnline ? 'db-dot online' : 'db-dot offline';
    }
    if (txtDbStatus) {
      txtDbStatus.textContent = isOnline ? '🗄️ SQLite DB: Online' : '🗄️ SQLite DB: Offline';
    }
    if (dbSyncPill) {
      dbSyncPill.textContent = isOnline ? '⚡ SQLite Synchronized' : '⚠️ Local Fallback Mode';
    }
  }

  function openDbInspectorModal() {
    if (dbInspectorModal) {
      dbInspectorModal.classList.remove('hidden');
      refreshDbInspector();
    }
  }

  function closeDbInspectorModal() {
    if (dbInspectorModal) {
      dbInspectorModal.classList.add('hidden');
    }
  }

  async function refreshDbInspector() {
    const stats = await backendApi.getDbStats();
    if (stats) {
      if (dbFileVal) dbFileVal.textContent = stats.database_file || 'agri_fence.db';
      if (dbLogCountVal) dbLogCountVal.textContent = `${stats.tables.security_logs} records`;
      if (dbDetectionsCountVal) dbDetectionsCountVal.textContent = `${stats.tables.camera_detections} records`;
      if (dbSnapshotsCountVal) dbSnapshotsCountVal.textContent = `${stats.tables.camera_snapshots} frames`;
      if (dbSizeVal) dbSizeVal.textContent = `${stats.database_size_kb} KB`;
      updateDbBadge(true);
    } else {
      updateDbBadge(false);
    }
  }

  if (dbStatusBadge) {
    dbStatusBadge.addEventListener('click', openDbInspectorModal);
  }
  if (btnCloseDbModalX) {
    btnCloseDbModalX.addEventListener('click', closeDbInspectorModal);
  }
  if (btnCloseDbModal) {
    btnCloseDbModal.addEventListener('click', closeDbInspectorModal);
  }
  if (btnRefreshDbStats) {
    btnRefreshDbStats.addEventListener('click', () => {
      refreshDbInspector();
    });
  }

  // --- Clock Updater ---
  function updateClock() {
    const now = new Date();
    if (liveClockEl) liveClockEl.textContent = now.toLocaleTimeString();
  }
  setInterval(updateClock, 1000);
  updateClock();

  function getTimestamp() {
    return new Date().toLocaleTimeString();
  }

  // --- Mobile Number Authentication, Alert Routing & Control System ---
  function formatPhoneDisplay(phone) {
    if (!phone) return '+91 (Unlinked)';
    const clean = phone.replace(/\D/g, '');
    if (clean.length === 10) {
      return `+91 ${clean.slice(0, 5)} ${clean.slice(5)}`;
    }
    return `+91 ${phone}`;
  }

  function showSmsToast(message, customTarget) {
    if (!mobileSmsToast) return;
    const target = customTarget || (state.mobileAuth.isLoggedIn ? formatPhoneDisplay(state.mobileAuth.phone) : 'Central Security Grid');
    if (toastTarget) toastTarget.textContent = `To: ${target}`;
    if (toastTime) toastTime.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (toastMsgText) toastMsgText.textContent = message;

    mobileSmsToast.classList.remove('hidden');

    if (smsToastTimer) clearTimeout(smsToastTimer);
    smsToastTimer = setTimeout(() => {
      mobileSmsToast.classList.add('hidden');
    }, 5500);
  }

  if (btnCloseSmsToast && mobileSmsToast) {
    btnCloseSmsToast.addEventListener('click', () => {
      mobileSmsToast.classList.add('hidden');
      if (smsToastTimer) clearTimeout(smsToastTimer);
    });
  }

  function updateMobileAuthUI() {
    if (state.mobileAuth.isLoggedIn) {
      if (mobileLoginWidget) mobileLoginWidget.classList.remove('unlinked');
      if (txtMobileAuthStatus) txtMobileAuthStatus.textContent = 'Mobile Control:';
      if (hdrMobileNumberPill) {
        hdrMobileNumberPill.textContent = formatPhoneDisplay(state.mobileAuth.phone);
        hdrMobileNumberPill.title = `Authorized: ${state.mobileAuth.ownerName} (${state.mobileAuth.role})`;
      }
      if (btnDisconnectMobile) btnDisconnectMobile.classList.remove('hidden');
      if (pillMobileDispatch) {
        pillMobileDispatch.innerHTML = `<span class="pill-dot"></span> 📱 Alert SMS: ${formatPhoneDisplay(state.mobileAuth.phone)}`;
        pillMobileDispatch.classList.add('pill-mobile-active');
      }
    } else {
      if (mobileLoginWidget) mobileLoginWidget.classList.add('unlinked');
      if (txtMobileAuthStatus) txtMobileAuthStatus.textContent = '🔒 Link Mobile:';
      if (hdrMobileNumberPill) {
        hdrMobileNumberPill.textContent = 'Controls Locked';
        hdrMobileNumberPill.title = 'Click to authenticate mobile number and unlock system controls';
      }
      if (btnDisconnectMobile) btnDisconnectMobile.classList.add('hidden');
      if (pillMobileDispatch) {
        pillMobileDispatch.innerHTML = `<span class="pill-dot"></span> ⚠️ Mobile SMS: UNLINKED`;
        pillMobileDispatch.classList.remove('pill-mobile-active');
      }
    }
  }

  function openMobileAuthModal(notice) {
    initAudio();
    if (mobileAuthModal) {
      mobileAuthModal.classList.remove('hidden');
      if (inputMobileNumber) {
        inputMobileNumber.value = state.mobileAuth.phone || '7305947022';
        inputMobileNumber.focus();
      }
      if (inputOwnerName) inputOwnerName.value = state.mobileAuth.ownerName || 'Kamalish R';
      if (selectMobileRole) selectMobileRole.value = state.mobileAuth.role || 'Primary Farm Owner';
      if (mobileAuthFeedback) {
        if (notice) {
          mobileAuthFeedback.className = 'mobile-feedback feedback-warn';
          mobileAuthFeedback.textContent = notice;
          mobileAuthFeedback.classList.remove('hidden');
        } else {
          mobileAuthFeedback.className = 'mobile-feedback hidden';
          mobileAuthFeedback.textContent = '';
        }
      }
    }
  }

  function closeMobileAuthModal() {
    if (mobileAuthModal) mobileAuthModal.classList.add('hidden');
  }

  function requireMobileControl(actionFn, actionName) {
    if (state.mobileAuth.isLoggedIn) {
      actionFn();
    } else {
      openMobileAuthModal(`🔒 Mobile Login Required: Please authenticate your 10-digit mobile number to authorize ${actionName || 'fence controls'} and route alert notifications.`);
    }
  }

  if (btnOpenMobileAuthModal) {
    btnOpenMobileAuthModal.addEventListener('click', () => {
      openMobileAuthModal();
    });
  }

  if (btnDisconnectMobile) {
    btnDisconnectMobile.addEventListener('click', (e) => {
      e.stopPropagation();
      initAudio();
      state.mobileAuth.isLoggedIn = false;
      localStorage.setItem('agrishield_mobile_logged', 'false');
      backendApi.disconnectMobile();
      updateMobileAuthUI();
      addLog('Auth Status', `📱 Mobile number ${formatPhoneDisplay(state.mobileAuth.phone)} disconnected. Remote controls locked.`, 'tag-warning', 'Central Security Console');
      showSmsToast('Mobile number disconnected. Fence remote controls locked.');
    });
  }

  if (btnCloseMobileAuthModalX) {
    btnCloseMobileAuthModalX.addEventListener('click', closeMobileAuthModal);
  }
  if (btnCancelMobileAuth) {
    btnCancelMobileAuth.addEventListener('click', closeMobileAuthModal);
  }

  // Preset chips click
  presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const phone = chip.getAttribute('data-phone');
      const name = chip.getAttribute('data-name');
      const role = chip.getAttribute('data-role');
      if (inputMobileNumber && phone) inputMobileNumber.value = phone;
      if (inputOwnerName && name) inputOwnerName.value = name;
      if (selectMobileRole && role) selectMobileRole.value = role;
    });
  });

  // Mobile Auth Form Submit
  if (mobileAuthForm) {
    mobileAuthForm.addEventListener('submit', (e) => {
      e.preventDefault();
      initAudio();
      const rawPhone = inputMobileNumber ? inputMobileNumber.value.trim() : '';
      const cleanPhone = rawPhone.replace(/\D/g, '');

      if (cleanPhone.length !== 10) {
        if (mobileAuthFeedback) {
          mobileAuthFeedback.className = 'mobile-feedback feedback-warn';
          mobileAuthFeedback.textContent = '❌ Please enter a valid 10-digit mobile number.';
          mobileAuthFeedback.classList.remove('hidden');
        }
        return;
      }

      const name = inputOwnerName ? inputOwnerName.value.trim() || 'Kamalish R' : 'Kamalish R';
      const role = selectMobileRole ? selectMobileRole.value : 'Primary Farm Owner';

      state.mobileAuth.isLoggedIn = true;
      state.mobileAuth.phone = cleanPhone;
      state.mobileAuth.ownerName = name;
      state.mobileAuth.role = role;

      localStorage.setItem('agrishield_mobile_logged', 'true');
      localStorage.setItem('agrishield_mobile_phone', cleanPhone);
      localStorage.setItem('agrishield_mobile_name', name);
      localStorage.setItem('agrishield_mobile_role', role);

      backendApi.saveMobileLogin(cleanPhone, name, role);

      if (mobileAuthFeedback) {
        mobileAuthFeedback.className = 'mobile-feedback feedback-success';
        mobileAuthFeedback.textContent = `✓ Mobile Verified! +91 ${cleanPhone} (${name}) authorized for remote system controls and instant emergency SMS alerts.`;
        mobileAuthFeedback.classList.remove('hidden');
      }

      updateMobileAuthUI();
      addLog('Mobile Auth', `📱 Mobile +91 ${cleanPhone} (${name}) verified for alert dispatch & controls.`, 'tag-normal', `📲 +91 ${cleanPhone} (${name})`);
      showSmsToast(`AgriShield Security: Mobile +91 ${cleanPhone} linked for perimeter controls and emergency siren SMS alerts.`);

      setTimeout(() => {
        closeMobileAuthModal();
      }, 700);
    });
  }

  // --- Header AI Assistant Button ---
  if (btnOpenAiChatHeader) {
    btnOpenAiChatHeader.addEventListener('click', () => {
      initAudio();
      toggleAiChatWindow();
    });
  }

  // --- AI ASSISTANT CHAT ENGINE ---
  function toggleAiChatWindow() {
    if (aiChatWindow) {
      aiChatWindow.classList.toggle('hidden');
      if (!aiChatWindow.classList.contains('hidden') && aiChatInput) {
        aiChatInput.focus();
      }
    }
  }

  if (aiChatToggleBtn) aiChatToggleBtn.addEventListener('click', toggleAiChatWindow);
  if (btnCloseAiChat) btnCloseAiChat.addEventListener('click', () => aiChatWindow.classList.add('hidden'));

  // Toggle AI Voice Speech Synthesis
  if (btnToggleAiVoice) {
    btnToggleAiVoice.addEventListener('click', () => {
      state.aiVoiceEnabled = !state.aiVoiceEnabled;
      if (state.aiVoiceEnabled) {
        btnToggleAiVoice.textContent = '🔊 Voice: ON';
        btnToggleAiVoice.classList.remove('muted');
      } else {
        btnToggleAiVoice.textContent = '🔇 Voice: OFF';
        btnToggleAiVoice.classList.add('muted');
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      }
    });
  }

  function addChatMessage(sender, text) {
    if (!aiChatMessages) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg msg-${sender}`;

    const avatar = sender === 'ai' ? '🤖' : '👤';
    
    msgDiv.innerHTML = `
      <div class="msg-avatar">${avatar}</div>
      <div class="msg-content"><p>${text}</p></div>
    `;

    aiChatMessages.appendChild(msgDiv);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

    if (sender === 'ai' && state.aiVoiceEnabled) {
      speakAiResponse(text);
    }
  }

  // Speech Synthesis Voice Output
  function speakAiResponse(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel(); // stop previous
      // Strip HTML tags & emojis for clean speech
      const cleanText = text.replace(/<[^>]*>?/gm, '').replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      if (state.currentLang === 'ta') utterance.lang = 'ta-IN';
      else if (state.currentLang === 'hi') utterance.lang = 'hi-IN';
      else utterance.lang = 'en-US';

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis error:", e);
    }
  }

  // AI Intent Parsing & Command Execution Engine
  function processAiUserMessage(userQuery) {
    const q = userQuery.toLowerCase().trim();

    addChatMessage('user', userQuery);

    setTimeout(() => {
      let reply = "";

      // Intent 1: Check Current Voltage
      if (q.includes('voltage') || q.includes('kv') || q.includes('current') || q.includes('power level')) {
        const v = state.voltage.toFixed(1);
        if (state.breakerOpen || state.voltage === 0.0) {
          reply = `⚡ <strong>Fence Power is OFF</strong> (0.0 kV). The circuit breaker is tripped for emergency safety.`;
        } else if (state.voltage > 8.0) {
          reply = `⚡ <strong>Critical Overvoltage Alert!</strong> Current voltage is <strong>${v} kV</strong>. High risk of arcing or vegetation contact. Siren is active.`;
        } else if (state.voltage > 6.0) {
          reply = `⚡ Voltage spike detected! Current voltage is <strong>${v} kV</strong> (above safe 6.0 kV limit). System is monitoring.`;
        } else {
          reply = `⚡ Current voltage is operating at an optimal baseline level of <strong>${v} kV</strong>. Safe range is 4.5 to 6.0 kV.`;
        }

      // Intent 2: Check Animal Intrusion / Motion
      } else if (q.includes('animal') || q.includes('boar') || q.includes('elephant') || q.includes('deer') || q.includes('intrusion') || q.includes('motion')) {
        if (state.animalIntrusion || state.touchObject === 'animal') {
          const animalName = state.animalIntrusion ? state.animalIntrusion.type : 'Wild Boar 🐗';
          const zone = state.animalIntrusion ? state.animalIntrusion.zone : 'Field Zone 2';
          reply = `🚨 <strong>INTRUSION ALERT ACTIVE!</strong> ${animalName} detected at ${zone}. High-voltage deterrent pulse active and emergency alert broadcast to Central Security Console & Perimeter Sirens.`;
        } else {
          reply = `🟢 <strong>No animal intrusions detected.</strong> Perimeter motion sensors across Field Zones 1 to 4 are fully active and clear.`;
        }

      // Intent 3: Mobile Number & Control Profile
      } else if (q.includes('mobile') || q.includes('phone') || q.includes('number') || q.includes('owner') || q.includes('operator') || q.includes('login') || q.includes('who') || q.includes('control') || q.includes('security')) {
        const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);
        if (state.mobileAuth.isLoggedIn) {
          reply = `📱 <strong>Active Mobile Control & Alert Destination:</strong><br>• Linked Mobile: <strong>${phoneStr}</strong><br>• Authorized Operator: <strong>${state.mobileAuth.ownerName}</strong> (${state.mobileAuth.role})<br>• System Controls: <strong>🟢 Authorized & Armed</strong><br>• Emergency Alerts: <strong>Instant SMS & siren calls routed to ${phoneStr}</strong>.`;
        } else {
          reply = `🔒 <strong>Mobile Unlinked:</strong> Remote controls are currently locked. Click the <strong>📱 Link Mobile</strong> button in the top bar to authenticate your 10-digit number and authorize controls.`;
        }

      // Intent 4: Fence Safety / Health
      } else if (q.includes('safe') || q.includes('status') || q.includes('health') || q.includes('field') || q.includes('condition')) {
        if (state.fenceStatus === 'ACTIVE') {
          reply = `🛡️ <strong>Perimeter Status: SAFE & ACTIVE.</strong> 2.4 km multi-strand fence is fully energized at ${state.voltage.toFixed(1)} kV with a 1.2 Hz pulse frequency.`;
        } else if (state.fenceStatus === 'POWER OFF') {
          reply = `🔴 <strong>Perimeter Status: POWER DISCONNECTED.</strong> Circuit breaker tripped due to surge. Reset system to restore power.`;
        } else {
          reply = `🟡 <strong>Perimeter Status: WARNING STATE.</strong> High voltage surge (${state.voltage.toFixed(1)} kV) detected. Strobe beacon active.`;
        }

      // Intent 5: Command Execution - Reset System
      } else if (q.includes('reset') || q.includes('clear')) {
        if (btnReset) btnReset.click();
        reply = `🔄 <strong>Command Executed:</strong> System reset complete! Baseline voltage restored to 5.2 kV, breaker closed, and alerts cleared.`;

      // Intent 6: Command Execution - Broadcast Emergency Alert
      } else if (q.includes('send alert') || q.includes('broadcast') || q.includes('notify all') || q.includes('alert')) {
        if (btnSendAlertToAll) btnSendAlertToAll.click();
        reply = `🚨 <strong>Command Executed:</strong> Emergency broadcast alert & perimeter audio sirens triggered across all sectors!`;

      // Intent 7: Command Execution - Voltage Presets
      } else if (q.includes('normal')) {
        if (btnNormal) btnNormal.click();
        reply = `🟢 <strong>Command Executed:</strong> Voltage set to Normal 5.2 kV baseline.`;
      } else if (q.includes('high')) {
        if (btnHigh) btnHigh.click();
        reply = `🟡 <strong>Command Executed:</strong> High voltage surge (7.8 / 8.8 kV) simulated.`;
      } else if (q.includes('danger') || q.includes('cut') || q.includes('turn off')) {
        if (btnDangerous) btnDangerous.click();
        reply = `🔴 <strong>Command Executed:</strong> Dangerous surge simulated! Emergency circuit breaker tripped (0.0 kV).`;

      // Intent 8: Siren Alarm / Mute
      } else if (q.includes('siren') || q.includes('mute') || q.includes('alarm') || q.includes('sound')) {
        if (btnToggleSound) btnToggleSound.click();
        reply = `🔊 <strong>Command Executed:</strong> Siren alarm sound toggled (${state.soundEnabled ? 'ON' : 'OFF'}).`;

      // Intent 9: Open AI Field Camera & Webcam Surveillance
      } else if (q.includes('cam') || q.includes('camera') || q.includes('webcam') || q.includes('video') || q.includes('surveillance')) {
        if (typeof openAiCamModal === 'function') openAiCamModal();
        reply = `🎥 <strong>Command Executed:</strong> Opening AI Field Camera Feed & Hardware Webcam Controls! Computer vision perimeter surveillance is active.`;

      // Intent 10: Greetings & Help
      } else if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('help') || q.includes('who are you')) {
        reply = `Hello! I am <strong>AgriShield AI</strong> 🌾⚡<br>I provide real-time telemetry analysis for your agricultural electric fence. You can ask me about:<br>• Current voltage & breaker status<br>• Animal intrusion alerts<br>• Active operator & security status<br>• AI Field Cameras & live laptop webcam<br>Or tell me to <em>Reset System</em>, <em>Open Camera</em>, or <em>Broadcast Alert</em>!`;

      // Fallback Response
      } else {
        reply = `I am continuously monitoring your 2.4 km multi-strand fence. Current voltage is <strong>${state.voltage.toFixed(1)} kV</strong> (${state.fenceStatus}). You can ask me about voltage, animal intrusions, security status, or commands like <em>Reset System</em>.`;
      }

      addChatMessage('ai', reply);
    }, 400);
  }

  // Bind Form Submit & Quick Chips
  if (aiChatForm) {
    aiChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      initAudio();
      const txt = aiChatInput ? aiChatInput.value.trim() : '';
      if (txt) {
        processAiUserMessage(txt);
        aiChatInput.value = '';
      }
    });
  }

  chipBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      initAudio();
      const q = btn.getAttribute('data-query');
      if (q) {
        processAiUserMessage(q);
      }
    });
  });

  // --- Language Switcher Function ---
  function applyLanguage(lang) {
    state.currentLang = lang;
    const t = translations[lang];

    Object.keys(t).forEach(key => {
      const el = document.getElementById(key);
      if (el) {
        el.textContent = t[key];
      }
    });

    updateDashboard();
  }

  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      applyLanguage(e.target.value);
    });
  }

  // --- Logger Function ---
  function addLog(category, details, tagClass, recipientOverride, skipBackend = false) {
    const defaultRecipient = state.mobileAuth && state.mobileAuth.isLoggedIn
      ? `📲 +91 ${state.mobileAuth.phone} (${state.mobileAuth.ownerName})`
      : (state.currentLang === 'ta' ? '🛡️ மத்திய பாதுகாப்பு பிரிவு' : 
         state.currentLang === 'hi' ? '🛡️ केंद्रीय सुरक्षा नियंत्रण कक्ष' : 
         '🛡️ Central Security Console');

    const recipientText = recipientOverride || defaultRecipient;

    const statusText = state.currentLang === 'ta' ? 'அனுப்பப்பட்டது 📡' : 
                       state.currentLang === 'hi' ? 'भेजा गया 📡' : 
                       'Dispatched 📡';

    const logItem = {
      timestamp: getTimestamp(),
      category: category,
      details: details,
      recipient: recipientText,
      status: statusText,
      tagClass: tagClass || 'tag-normal'
    };
    state.logHistory.unshift(logItem);
    renderLogs();
    if (!skipBackend) {
      backendApi.saveLog(logItem);
    }
  }

  function renderLogs() {
    if (!notifLogBody) return;
    notifLogBody.innerHTML = '';
    if (state.logHistory.length === 0) {
      const emptyMsg = state.currentLang === 'ta' ? 'அறிவிப்பு பதிவுகள் எதுவும் இல்லை.' :
                       state.currentLang === 'hi' ? 'अभी तक कोई अधिसूचना दर्ज नहीं की गई है।' :
                       'No notifications logged yet.';
      notifLogBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-muted);">${emptyMsg}</td></tr>`;
      return;
    }

    state.logHistory.forEach(log => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-family: monospace; font-size: 0.82rem;">${log.timestamp}</td>
        <td><span class="log-tag ${log.tagClass}">${log.category}</span></td>
        <td>${log.details}</td>
        <td style="font-size: 0.8rem; font-family: monospace;">${log.recipient}</td>
        <td style="color: var(--color-normal); font-weight: 700;">${log.status}</td>
      `;
      notifLogBody.appendChild(tr);
    });
  }

  // --- Core Dashboard Renderer & State Sync ---
  function updateDashboard() {
    const t = translations[state.currentLang];

    // Update Slider text
    if (sliderValText) sliderValText.textContent = `${state.voltage.toFixed(1)} kV`;
    if (voltageSlider) voltageSlider.value = state.voltage;

    // Update Breaker Button text
    if (btnToggleBreaker) {
      if (state.breakerOpen) {
        btnToggleBreaker.className = 'btn-toggle btn-breaker-off';
        btnToggleBreaker.textContent = '⚡ Breaker: OPEN (Power Disconnected)';
      } else {
        btnToggleBreaker.className = 'btn-toggle btn-breaker-on';
        btnToggleBreaker.textContent = '⚡ Breaker: CLOSED (Power Connected)';
      }
    }

    // Update Voltage Card
    if (voltageValue) voltageValue.textContent = state.voltage.toFixed(1);
    let barWidth = Math.min((state.voltage / 10.0) * 100, 100);
    if (voltageBarFill) voltageBarFill.style.width = `${barWidth}%`;

    // Calculate Fence State from voltage & breaker
    if (state.breakerOpen || state.voltage === 0.0) {
      state.fenceStatus = 'POWER OFF';
    } else if (state.voltage > 8.0) {
      state.fenceStatus = 'WARNING 2';
    } else if (state.voltage > 6.0) {
      state.fenceStatus = 'WARNING 1';
    } else {
      state.fenceStatus = 'ACTIVE';
    }

    // Status Dependent Updates
    if (state.fenceStatus === 'ACTIVE') {
      if (globalStatusBadge) globalStatusBadge.className = 'system-badge badge-active';
      if (globalStatusText) globalStatusText.textContent = t.sysActive;

      if (fenceIndicator) {
        fenceIndicator.className = 'status-indicator active';
        fenceIndicator.textContent = t.indActive;
      }
      if (fenceStatusTitle) fenceStatusTitle.textContent = t.fenceActive;
      if (fenceStatusDesc) fenceStatusDesc.textContent = t.fenceDescActive;
      if (breakerStatus) breakerStatus.textContent = t.breakerClosed;
      if (pulseRate) pulseRate.textContent = t.pulseNormal;

      if (voltageStateBadge) {
        voltageStateBadge.className = 'metric-badge badge-normal';
        voltageStateBadge.textContent = t.badgeNormal;
      }
      if (voltageBarFill) voltageBarFill.style.backgroundColor = 'var(--color-normal)';
      if (voltageConditionText) voltageConditionText.textContent = t.condNormal;

    } else if (state.fenceStatus === 'WARNING 1') {
      if (globalStatusBadge) globalStatusBadge.className = 'system-badge badge-warning';
      if (globalStatusText) globalStatusText.textContent = t.sysWarn1;

      if (fenceIndicator) {
        fenceIndicator.className = 'status-indicator warning';
        fenceIndicator.textContent = t.indWarn1;
      }
      if (fenceStatusTitle) fenceStatusTitle.textContent = t.fenceWarn1;
      if (fenceStatusDesc) fenceStatusDesc.textContent = t.fenceDescWarn1;
      if (breakerStatus) breakerStatus.textContent = t.breakerClosedMon;
      if (pulseRate) pulseRate.textContent = t.pulseNormal;

      if (voltageStateBadge) {
        voltageStateBadge.className = 'metric-badge badge-warning1';
        voltageStateBadge.textContent = t.badgeElevated;
      }
      if (voltageBarFill) voltageBarFill.style.backgroundColor = 'var(--color-warning1)';
      if (voltageConditionText) voltageConditionText.textContent = t.condElevated;

    } else if (state.fenceStatus === 'WARNING 2') {
      if (globalStatusBadge) globalStatusBadge.className = 'system-badge badge-warning';
      if (globalStatusText) globalStatusText.textContent = t.sysWarn2;

      if (fenceIndicator) {
        fenceIndicator.className = 'status-indicator warning';
        fenceIndicator.textContent = t.indWarn2;
      }
      if (fenceStatusTitle) fenceStatusTitle.textContent = t.fenceWarn2;
      if (fenceStatusDesc) fenceStatusDesc.textContent = t.fenceDescWarn2;
      if (breakerStatus) breakerStatus.textContent = t.breakerClosedAlert;
      if (pulseRate) pulseRate.textContent = t.pulseFast;

      if (voltageStateBadge) {
        voltageStateBadge.className = 'metric-badge badge-warning2';
        voltageStateBadge.textContent = t.badgeSustained;
      }
      if (voltageBarFill) voltageBarFill.style.backgroundColor = 'var(--color-warning2)';
      if (voltageConditionText) voltageConditionText.textContent = t.condSustained;

    } else if (state.fenceStatus === 'POWER OFF') {
      if (globalStatusBadge) globalStatusBadge.className = 'system-badge badge-danger';
      if (globalStatusText) globalStatusText.textContent = t.sysDanger;

      if (fenceIndicator) {
        fenceIndicator.className = 'status-indicator off';
        fenceIndicator.textContent = t.indOff;
      }
      if (fenceStatusTitle) fenceStatusTitle.textContent = t.fenceOff;
      if (fenceStatusDesc) fenceStatusDesc.textContent = t.fenceDescOff;
      if (breakerStatus) breakerStatus.textContent = t.breakerOpen;
      if (pulseRate) pulseRate.textContent = t.pulseOff;

      if (voltageStateBadge) {
        voltageStateBadge.className = 'metric-badge badge-danger';
        voltageStateBadge.textContent = t.badgePowerCut;
      }
      if (voltageBarFill) voltageBarFill.style.backgroundColor = 'var(--color-danger)';
      if (voltageConditionText) voltageConditionText.textContent = t.condDanger;
    }

    // Animal Intrusion Card Render
    if (state.animalIntrusion) {
      if (animalIndicator) {
        animalIndicator.className = 'status-indicator alert';
        animalIndicator.textContent = t.indAlert;
      }
      if (noIntrusionView) noIntrusionView.classList.add('hidden');
      if (intrusionView) intrusionView.classList.remove('hidden');

      if (animalAvatar) animalAvatar.textContent = state.animalIntrusion.avatar;
      if (animalType) animalType.textContent = state.animalIntrusion.type;
      if (animalZone) animalZone.textContent = state.animalIntrusion.zone;
      if (animalTime) animalTime.textContent = state.animalIntrusion.time;

      if (animalVisualWrap) animalVisualWrap.classList.add('alert-active');
      if (animalCamTagText) animalCamTagText.textContent = `🚨 CAM 1: INTRUSION LOCKED • ${state.animalIntrusion.type.toUpperCase()}`;
    } else {
      if (animalIndicator) {
        animalIndicator.className = 'status-indicator clear';
        animalIndicator.textContent = t.indClear;
      }
      if (noIntrusionView) noIntrusionView.classList.remove('hidden');
      if (intrusionView) intrusionView.classList.add('hidden');

      if (animalVisualWrap) animalVisualWrap.classList.remove('alert-active');
      if (animalCamTagText) animalCamTagText.textContent = 'CAM 1: IR NIGHT SURVEILLANCE • PERIMETER CLEAR';
    }

    // Siren Check
    updateSirenState();

    // Update AI Monitoring Insight Card
    updateAIInsight();

    // Update Workflow Step Highlights
    updateWorkflowHighlights();
  }

  // --- Dynamic AI Insight Engine ---
  function updateAIInsight() {
    const t = translations[state.currentLang];

    let riskBadgeText = t.riskLow;
    let riskClass = 'risk-low';
    let anomalyScore = '0.02';
    let statusText = state.currentLang === 'ta' ? 'நிலையானது' : state.currentLang === 'hi' ? 'स्थिर' : 'Stable';
    let explanation = '';

    if (state.forcedRisk !== 'AUTO') {
      riskBadgeText = t[`risk${state.forcedRisk.slice(0,1) + state.forcedRisk.slice(1).toLowerCase()}`] || `${state.forcedRisk} RISK`;
      riskClass = `risk-${state.forcedRisk.toLowerCase()}`;
      anomalyScore = state.forcedRisk === 'CRITICAL' ? '0.99' : state.forcedRisk === 'HIGH' ? '0.78' : state.forcedRisk === 'MEDIUM' ? '0.45' : '0.02';
      statusText = 'Forced Override';
      explanation = `[Override Mode Active]: System forced to ${state.forcedRisk} Risk level via manual testing control panel. Emergency alert broadcasted to Central Security Console.`;

    } else if (state.fenceStatus === 'POWER OFF') {
      riskBadgeText = t.riskCrit;
      riskClass = 'risk-critical';
      anomalyScore = '0.98';
      statusText = state.currentLang === 'ta' ? 'அவசர துண்டிப்பு' : state.currentLang === 'hi' ? 'ஆपातकालीन ट्रिप' : 'Emergency Trip';
      explanation = t.aiExpDanger;

    } else if (state.animalIntrusion || state.touchObject === 'animal') {
      riskBadgeText = state.fenceStatus === 'WARNING 2' ? t.riskCrit : t.riskHigh;
      riskClass = state.fenceStatus === 'WARNING 2' ? 'risk-critical' : 'risk-high';
      anomalyScore = '0.85';
      statusText = state.currentLang === 'ta' ? 'ஊடுருவல்' : state.currentLang === 'hi' ? 'घुसपैठ' : 'Physical Breach';
      explanation = state.animalIntrusion ? `${t.aiExpAnimal} (${state.animalIntrusion.type} - ${state.animalIntrusion.zone}). SMS alert sent to ${formatPhoneDisplay(state.mobileAuth.phone)}.` : `3D Contact: Wild animal pushing fence! Audio siren active and emergency breach SMS dispatched to ${formatPhoneDisplay(state.mobileAuth.phone)}.`;

    } else if (state.touchObject === 'branch') {
      riskBadgeText = t.riskMed;
      riskClass = 'risk-medium';
      anomalyScore = '0.48';
      statusText = 'Vegetation Contact';
      explanation = `3D Contact: Tree branch touching fence wire strands. Vegetation warning alert sent to ${formatPhoneDisplay(state.mobileAuth.phone)}.`;

    } else if (state.touchObject === 'metal') {
      riskBadgeText = t.riskHigh;
      riskClass = 'risk-high';
      anomalyScore = '0.91';
      statusText = 'Metallic Short Circuit';
      explanation = `3D Contact: Conductive metal rod short circuit! Immediate trip & emergency siren alert dispatched to ${formatPhoneDisplay(state.mobileAuth.phone)}.`;

    } else if (state.fenceStatus === 'WARNING 2') {
      riskBadgeText = t.riskHigh;
      riskClass = 'risk-high';
      anomalyScore = '0.76';
      statusText = state.currentLang === 'ta' ? 'நீடித்த எழுச்சி' : state.currentLang === 'hi' ? 'लगातार वृद्धि' : 'Sustained Surge';
      explanation = t.aiExpWarn2;

    } else if (state.fenceStatus === 'WARNING 1') {
      riskBadgeText = t.riskMed;
      riskClass = 'risk-medium';
      anomalyScore = '0.45';
      statusText = state.currentLang === 'ta' ? 'மின்னழுத்த மாற்றம்' : state.currentLang === 'hi' ? 'वोल्टेज விसंगति' : 'Voltage Anomaly';
      explanation = t.aiExpWarn1;

    } else {
      riskBadgeText = t.riskLow;
      riskClass = 'risk-low';
      anomalyScore = '0.02';
      statusText = state.currentLang === 'ta' ? 'நிலையானது' : state.currentLang === 'hi' ? 'स्थिर' : 'Stable';
      explanation = t.aiExpNormal;
    }

    if (aiRiskBadge) {
      aiRiskBadge.textContent = riskBadgeText;
      aiRiskBadge.className = `ai-risk-badge ${riskClass}`;
    }
    if (aiExplanation) aiExplanation.textContent = explanation;
    if (aiAnomalyScore) aiAnomalyScore.textContent = `${anomalyScore} (${riskBadgeText})`;
    if (aiPredictiveStatus) aiPredictiveStatus.textContent = statusText;

    // Trigger debounced SQLite status synchronization
    triggerBackendStatusSync();
  }

  let backendSyncTimer = null;
  function triggerBackendStatusSync() {
    if (backendSyncTimer) clearTimeout(backendSyncTimer);
    backendSyncTimer = setTimeout(() => {
      backendApi.saveStatus({
        voltage: state.voltage,
        breaker_open: state.breakerOpen ? 1 : 0,
        sound_enabled: state.soundEnabled ? 1 : 0,
        fence_status: state.fenceStatus,
        touch_object: state.touchObject,
        risk_level: state.forcedRisk || 'AUTO'
      });
    }, 250);
  }

  // --- Workflow Step Highlighter ---
  function updateWorkflowHighlights() {
    wfSteps.forEach(step => { if (step) step.classList.remove('active-step'); });

    if (state.fenceStatus === 'POWER OFF') {
      if (wfSteps[5]) wfSteps[5].classList.add('active-step');
    } else if (state.animalIntrusion || state.touchObject) {
      if (wfSteps[4]) wfSteps[4].classList.add('active-step');
    } else if (state.fenceStatus === 'WARNING 1' || state.fenceStatus === 'WARNING 2') {
      if (wfSteps[3]) wfSteps[3].classList.add('active-step');
    } else {
      if (wfSteps[0]) wfSteps[0].classList.add('active-step');
      if (wfSteps[1]) wfSteps[1].classList.add('active-step');
    }
  }

  // --- CONTROL BUTTON HANDLERS ---

  // 1. Normal Voltage Button
  if (btnNormal) {
    btnNormal.addEventListener('click', () => {
      requireMobileControl(() => {
        initAudio();
        state.voltage = 5.2;
        state.breakerOpen = false;
        state.highVoltageCount = 0;
        state.touchObject = null;
        state.animalIntrusion = null;
        state.forcedRisk = 'AUTO';
        if (overrideRiskSelect) overrideRiskSelect.value = 'AUTO';

        const t = translations[state.currentLang];
        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-normal';
          safetyAlertIcon.textContent = '🟢';
          safetyAlertTitle.textContent = t.alertNormalTitle;
          safetyAlertMessage.textContent = t.alertNormalMsg;
        }

        const cat = state.currentLang === 'ta' ? 'சாதாரண நிலை' : state.currentLang === 'hi' ? 'सामान्य स्थिति' : 'System Normal';
        addLog(cat, t.alertNormalMsg, 'tag-normal', `📲 ${formatPhoneDisplay(state.mobileAuth.phone)} (${state.mobileAuth.ownerName})`);
        updateDashboard();
      }, 'Voltage Normalization');
    });
  }

  // 2. High Voltage Button
  if (btnHigh) {
    btnHigh.addEventListener('click', () => {
      requireMobileControl(() => {
        initAudio();
        state.breakerOpen = false;
        const t = translations[state.currentLang];
        const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);

        if (state.highVoltageCount === 0) {
          state.highVoltageCount = 1;
          state.voltage = 7.8;

          if (safetyAlertBox) {
            safetyAlertBox.className = 'alert-box alert-warning1';
            safetyAlertIcon.textContent = '🟡';
            safetyAlertTitle.textContent = t.alertWarn1Title;
            safetyAlertMessage.textContent = `${t.alertWarn1Msg} — Warning SMS alert dispatched to ${phoneStr}.`;
          }

          const cat = state.currentLang === 'ta' ? 'எச்சரிக்கை 1' : state.currentLang === 'hi' ? 'चेतावनी 1' : 'Warning 1';
          addLog(cat, `${t.alertWarn1Msg} (Alert sent to ${phoneStr})`, 'tag-warning', `📲 ${phoneStr}`);
          showSmsToast(`⚠️ Warning 1: Elevated voltage 7.8 kV detected across Sector 2.`);

        } else {
          state.highVoltageCount = 2;
          state.voltage = 8.8;

          if (safetyAlertBox) {
            safetyAlertBox.className = 'alert-box alert-warning2';
            safetyAlertIcon.textContent = '🟠';
            safetyAlertTitle.textContent = t.alertWarn2Title;
            safetyAlertMessage.textContent = `${t.alertWarn2Msg} — Alert notification dispatched to ${phoneStr}.`;
          }

          const cat = state.currentLang === 'ta' ? 'எச்சரிக்கை 2' : state.currentLang === 'hi' ? 'चेतावनी 2' : 'Warning 2';
          addLog(cat, `${t.alertWarn2Msg} (Alert sent to ${phoneStr})`, 'tag-warning', `📲 ${phoneStr}`);
          showSmsToast(`🟠 Warning 2: Sustained surge 8.8 kV detected. Deterrent sirens active.`);
        }

        updateDashboard();
      }, 'Surge Simulation');
    });
  }

  // 3. Dangerous Voltage Button
  if (btnDangerous) {
    btnDangerous.addEventListener('click', () => {
      requireMobileControl(() => {
        initAudio();
        const t = translations[state.currentLang];
        const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);
        state.highVoltageCount = 0;
        state.voltage = 0.0;
        state.breakerOpen = true;

        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-danger';
          safetyAlertIcon.textContent = '🔴';
          safetyAlertTitle.textContent = t.alertDangerTitle;
          safetyAlertMessage.textContent = `${t.alertDangerMsg} — Emergency breaker tripped & critical SMS dispatched to ${phoneStr}!`;
        }

        const cat = state.currentLang === 'ta' ? 'ஆபத்து நிலை' : state.currentLang === 'hi' ? 'खतरा अलर्ट' : 'DANGER ALERT';
        addLog(cat, `${t.alertDangerMsg} (Emergency SMS sent to ${phoneStr})`, 'tag-danger', `📲 ${phoneStr} (Critical)`);
        showSmsToast(`🚨 CRITICAL SURGE: Circuit breaker tripped to 0.0 kV! Farm power cut off safely.`);
        updateDashboard();
      }, 'Emergency Trip Test');
    });
  }

  // 4. Simulate Animal Detection Button
  if (btnAnimal) {
    btnAnimal.addEventListener('click', () => {
      requireMobileControl(() => {
        initAudio();
        const currList = animalsList[state.currentLang];
        const randomAnimal = currList[Math.floor(Math.random() * currList.length)];
        const timeStr = getTimestamp();

        state.animalIntrusion = {
          type: randomAnimal.type,
          zone: randomAnimal.zone,
          avatar: randomAnimal.avatar,
          time: timeStr
        };
        state.touchObject = 'animal';
        state.voltage = 8.8;

        const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);
        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-animal';
          safetyAlertIcon.textContent = '🚨';
          safetyAlertTitle.textContent = `🚨 Intrusion: ${randomAnimal.type}`;
          safetyAlertMessage.textContent = `${randomAnimal.zone} — High-voltage deterrent pulse active & instant SMS alert dispatched to linked mobile (${phoneStr})!`;
        }

        backendApi.recordCameraDetection({
          timestamp: timeStr,
          camera_channel: 'Perimeter Sensor Array',
          target_type: randomAnimal.type,
          confidence: '97.5%',
          motion_intensity: 85,
          zone: randomAnimal.zone
        });

        const cat = state.currentLang === 'ta' ? 'விலங்கு ஊடுருவல்' : state.currentLang === 'hi' ? 'पशु घुसपैठ' : 'ANIMAL DETECTED';
        addLog(cat, `🚨 ${randomAnimal.type} detected at ${randomAnimal.zone}. Deterrent sirens active.`, 'tag-animal', `📲 ${phoneStr} (${state.mobileAuth.ownerName})`);
        showSmsToast(`🚨 INTRUSION: ${randomAnimal.type} detected at ${randomAnimal.zone}! Acoustic siren & deterrent pulse active.`);
        updateDashboard();
      }, 'Animal Intrusion Simulation');
    });
  }

  // 5. Send Broadcast Alert Button
  if (btnSendAlertToAll) {
    btnSendAlertToAll.addEventListener('click', () => {
      requireMobileControl(() => {
        initAudio();
        state.voltage = 8.8;
        state.touchObject = 'animal';

        const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);
        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-animal';
          safetyAlertIcon.textContent = '🚨';
          safetyAlertTitle.textContent = '🚨 EMERGENCY ALERT BROADCAST DISPATCHED';
          safetyAlertMessage.textContent = `Instant emergency SMS alert & deterrent siren calls dispatched to linked mobile (${phoneStr})!`;
        }

        addLog('Emergency Broadcast', `🚨 Manual Emergency Alert dispatched by ${state.mobileAuth.ownerName}.`, 'tag-danger', `📲 ${phoneStr} (Priority SMS)`);
        showSmsToast(`🚨 EMERGENCY ALERT: Manual panic broadcast initiated across all 4 field sectors.`);
        updateDashboard();
      }, 'Emergency Broadcast');
    });
  }

  // 6. Reset System Button
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      requireMobileControl(() => {
        initAudio();
        const t = translations[state.currentLang];
        state.voltage = 5.2;
        state.breakerOpen = false;
        state.highVoltageCount = 0;
        state.animalIntrusion = null;
        state.touchObject = null;
        state.forcedRisk = 'AUTO';
        if (overrideRiskSelect) overrideRiskSelect.value = 'AUTO';
        if (overrideModeTag) {
          overrideModeTag.textContent = 'AUTO MODE';
          overrideModeTag.className = 'status-indicator warning';
        }

        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-normal';
          safetyAlertIcon.textContent = '🟢';
          safetyAlertTitle.textContent = t.alertResetTitle;
          safetyAlertMessage.textContent = t.alertResetMsg;
        }

        const cat = state.currentLang === 'ta' ? 'மீட்டமைக்கப்பட்டது' : state.currentLang === 'hi' ? 'रीसेट सफल' : 'System Reset';
        addLog(cat, t.alertResetMsg, 'tag-normal', `📲 ${formatPhoneDisplay(state.mobileAuth.phone)} (${state.mobileAuth.ownerName})`);
        showSmsToast(`AgriShield: System reset command executed. Baseline 5.2 kV restored.`);
        updateDashboard();
      }, 'System Reset');
    });
  }

  // 7. Clear History Button
  if (btnClearLog) {
    btnClearLog.addEventListener('click', () => {
      state.logHistory = [];
      renderLogs();
      backendApi.clearLogs();
    });
  }

  // --- DEDICATED OVERRIDE CONTROL PANEL HANDLERS ---
  if (voltageSlider) {
    voltageSlider.addEventListener('input', (e) => {
      requireMobileControl(() => {
        initAudio();
        state.voltage = parseFloat(e.target.value);
        if (state.voltage > 0.0 && state.breakerOpen) {
          state.breakerOpen = false;
        }
        if (overrideModeTag) {
          overrideModeTag.textContent = 'OVERRIDE ACTIVE';
          overrideModeTag.className = 'status-indicator alert';
        }
        updateDashboard();
      }, 'Manual Voltage Override');
    });
  }

  if (btnToggleBreaker) {
    btnToggleBreaker.addEventListener('click', () => {
      requireMobileControl(() => {
        initAudio();
        state.breakerOpen = !state.breakerOpen;
        if (state.breakerOpen) {
          state.voltage = 0.0;
        } else {
          state.voltage = 5.2;
        }
        if (overrideModeTag) {
          overrideModeTag.textContent = 'OVERRIDE ACTIVE';
          overrideModeTag.className = 'status-indicator alert';
        }
        const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);
        addLog('Breaker Override', `Circuit breaker switched to ${state.breakerOpen ? 'OPEN (Trip)' : 'CLOSED (Energized)'} by ${state.mobileAuth.ownerName}.`, 'tag-warning', `📲 ${phoneStr}`);
        showSmsToast(`Breaker state modified to ${state.breakerOpen ? 'OPEN (0.0 kV)' : 'CLOSED (5.2 kV)'}`);
        updateDashboard();
      }, 'Circuit Breaker Toggle');
    });
  }

  if (overrideRiskSelect) {
    overrideRiskSelect.addEventListener('change', (e) => {
      requireMobileControl(() => {
        initAudio();
        state.forcedRisk = e.target.value;
        if (overrideModeTag) {
          if (state.forcedRisk !== 'AUTO') {
            overrideModeTag.textContent = 'OVERRIDE ACTIVE';
            overrideModeTag.className = 'status-indicator alert';
          } else {
            overrideModeTag.textContent = 'AUTO MODE';
            overrideModeTag.className = 'status-indicator warning';
          }
        }
        updateDashboard();
      }, 'Risk Override Change');
    });
  }

  // --- 3D & OVERRIDE TOUCH / PUSH BUTTON LISTENERS ---
  function triggerTouchObject(type) {
    requireMobileControl(() => {
      initAudio();
      state.touchObject = type;
      const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);

      if (type === 'branch') {
        state.voltage = 7.8;
        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-warning1';
          safetyAlertIcon.textContent = '🌿';
          safetyAlertTitle.textContent = '🌿 Tree Branch Touching Fence';
          safetyAlertMessage.textContent = `3D CAD Model: Tree branch fallen on high-voltage wires. Warning SMS dispatched to linked mobile (${phoneStr}).`;
        }
        addLog('3D Contact', `🌿 Tree Branch touching electric fence wire strands. Warning dispatched to ${phoneStr}.`, 'tag-warning', `📲 ${phoneStr}`);
        showSmsToast(`🌿 Warning: Tree branch impedance detected on high-voltage wire.`);

      } else if (type === 'animal') {
        state.voltage = 8.8;
        const currList = animalsList[state.currentLang];
        const boar = currList[0];
        state.animalIntrusion = {
          type: boar.type,
          zone: boar.zone,
          avatar: '🐗',
          time: getTimestamp()
        };
        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-animal';
          safetyAlertIcon.textContent = '🐗';
          safetyAlertTitle.textContent = '🐗 Wild Boar Pushing Fence';
          safetyAlertMessage.textContent = `3D CAD Model: Wild boar pushing through fence. Alarm strobe active & instant SMS sent to ${phoneStr}!`;
        }
        addLog('3D Intrusion', `🐗 Wild Boar pushing through fence. Deterrent sirens active.`, 'tag-animal', `📲 ${phoneStr} (${state.mobileAuth.ownerName})`);
        showSmsToast(`🐗 Intrusion: Wild boar pushing through perimeter fence! Alarm siren active.`);

      } else if (type === 'metal') {
        state.voltage = 9.5;
        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-danger';
          safetyAlertIcon.textContent = '🔩';
          safetyAlertTitle.textContent = '🔩 Metal Rod Short-Circuit';
          safetyAlertMessage.textContent = `3D CAD Model: Conductive metal rod short circuit! Critical alert dispatched to ${phoneStr}.`;
        }
        addLog('Short Circuit', `🔩 Metal Rod short circuit on high-voltage wires! Immediate trip alert to ${phoneStr}.`, 'tag-danger', `📲 ${phoneStr} (Critical)`);
        showSmsToast(`🔩 CRITICAL: Metal rod short-circuit detected on fence wires!`);

      } else {
        // Clear Touch
        state.touchObject = null;
        state.animalIntrusion = null;
        state.voltage = 5.2;
        if (safetyAlertBox) {
          safetyAlertBox.className = 'alert-box alert-normal';
          safetyAlertIcon.textContent = '🟢';
          safetyAlertTitle.textContent = 'Fence Contact Cleared';
          safetyAlertMessage.textContent = '3D CAD Model: Object removed from fence. Baseline 5.2 kV restored.';
        }
        addLog('3D Contact', '✨ Object contact cleared from fence in 3D CAD Model.', 'tag-normal', `📲 ${phoneStr}`);
      }

      if (overrideModeTag) {
        overrideModeTag.textContent = type ? 'TOUCH TEST ACTIVE' : 'AUTO MODE';
        overrideModeTag.className = type ? 'status-indicator alert' : 'status-indicator warning';
      }

      updateDashboard();
    }, 'Push / Touch Simulation');
  }

  // Register all push/touch buttons cleanly
  [btnTouchBranch, btnPushBranch].forEach(btn => {
    if (btn) btn.addEventListener('click', () => triggerTouchObject('branch'));
  });

  [btnTouchAnimal, btnPushBoar].forEach(btn => {
    if (btn) btn.addEventListener('click', () => triggerTouchObject('animal'));
  });

  [btnTouchMetal, btnPushMetal].forEach(btn => {
    if (btn) btn.addEventListener('click', () => triggerTouchObject('metal'));
  });

  [btnTouchClear, btnPushClear].forEach(btn => {
    if (btn) btn.addEventListener('click', () => triggerTouchObject(null));
  });

  // =========================================================
  // --- CAD MULTI-STRAND 3D ISOMETRIC CANVAS FENCE ENGINE ---
  // =========================================================

  const canvas = document.getElementById('fence3dCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let animationFrameId;
  let pulseOffset = 0;
  let sparkParticles = [];

  function resizeCanvas() {
    if (!canvas) return;
    const wrapper = document.getElementById('fence3dContainer');
    if (!wrapper) return;
    canvas.width = wrapper.clientWidth || 340;
    canvas.height = wrapper.clientHeight || 280;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // 3D CAD Engine Rendering Loop
  function draw3dFenceScene() {
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;

    // 1. Clean Background
    ctx.fillStyle = '#081711';
    ctx.fillRect(0, 0, w, h);

    // 2. Render 3D Ground
    ctx.fillStyle = '#113524';
    ctx.beginPath();
    ctx.moveTo(w * 0.05, h * 0.88);
    ctx.lineTo(w * 0.38, h * 0.42);
    ctx.lineTo(w * 0.95, h * 0.48);
    ctx.lineTo(w * 0.72, h * 0.96);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(34, 197, 94, 0.12)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 8; i++) {
      ctx.beginPath();
      let step = i / 8;
      ctx.moveTo(w * 0.05 + (w * 0.67) * step, h * 0.88 + (h * 0.08) * step);
      ctx.lineTo(w * 0.38 + (w * 0.57) * step, h * 0.42 + (h * 0.06) * step);
      ctx.stroke();
    }

    // 3. Render Metal T-Posts
    const posts = [
      { x: w * 0.18, y: h * 0.82, height: 140 },
      { x: w * 0.50, y: h * 0.65, height: 125 },
      { x: w * 0.82, y: h * 0.52, height: 110 }
    ];

    const NUM_STRANDS = 6;

    posts.forEach((p, postIdx) => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.beginPath();
      ctx.ellipse(p.x + 10, p.y + 5, 14, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(p.x - 12, p.y);
      ctx.lineTo(p.x + 12, p.y);
      ctx.lineTo(p.x, p.y - 15);
      ctx.closePath();
      ctx.fill();

      const postW = 10;
      ctx.fillStyle = '#475569';
      ctx.fillRect(p.x - postW / 2, p.y - p.height, postW, p.height);

      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(p.x - 2, p.y - p.height, 4, p.height);

      for (let s = 0; s < NUM_STRANDS; s++) {
        let wireY = p.y - (p.height * 0.15) - (s * (p.height * 0.14));
        
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.ellipse(p.x, wireY, 6, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = '#64748b';
        ctx.fillRect(p.x - 5, wireY - 1, 10, 2);
      }

      if (postIdx === 0 || postIdx === 2) {
        for (let s = 0; s < NUM_STRANDS; s++) {
          let wireY = p.y - (p.height * 0.15) - (s * (p.height * 0.14));
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          let coilX = postIdx === 0 ? p.x + 8 : p.x - 14;
          ctx.moveTo(coilX, wireY - 3);
          ctx.lineTo(coilX + 3, wireY + 3);
          ctx.lineTo(coilX + 6, wireY - 3);
          ctx.stroke();
        }
      }
    });

    // 4. Strobe Light Beacon
    const beaconPost = posts[1];
    const beaconY = beaconPost.y - beaconPost.height - 12;

    const isAlarmActive = (state.touchObject !== null) || (state.animalIntrusion !== null) || (state.voltage > 8.0);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(beaconPost.x - 6, beaconY, 12, 12);

    if (isAlarmActive) {
      const flash = Math.floor(Date.now() / 200) % 2 === 0;
      ctx.fillStyle = flash ? '#ef4444' : '#f87171';
      ctx.shadowColor = '#dc2626';
      ctx.shadowBlur = flash ? 25 : 10;
      ctx.beginPath();
      ctx.arc(beaconPost.x, beaconY - 4, 8, 0, Math.PI * 2);
      ctx.fill();

      if (flash) {
        ctx.strokeStyle = '#fca5a5';
        ctx.lineWidth = 2;
        for (let a = 0; a < 6; a++) {
          let angle = (a * Math.PI / 3) + (Date.now() / 300);
          ctx.beginPath();
          ctx.moveTo(beaconPost.x, beaconY - 4);
          ctx.lineTo(beaconPost.x + Math.cos(angle) * 22, (beaconY - 4) + Math.sin(angle) * 16);
          ctx.stroke();
        }
      }
      ctx.shadowBlur = 0;

    } else if (state.fenceStatus === 'POWER OFF') {
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(beaconPost.x, beaconY - 4, 7, 0, Math.PI * 2);
      ctx.fill();

    } else {
      ctx.fillStyle = '#10b981';
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(beaconPost.x, beaconY - 4, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // 5. Wire Glow Colors
    let wireGlowColor = '#10b981';
    let pulseSpeed = 2;

    if (state.fenceStatus === 'POWER OFF') {
      wireGlowColor = '#475569';
      pulseSpeed = 0;
      if (view3dStatus) {
        view3dStatus.textContent = 'POWER DISCONNECTED';
        view3dStatus.className = 'status-indicator off';
      }
    } else if (state.touchObject === 'metal') {
      wireGlowColor = '#ef4444';
      pulseSpeed = 6;
      if (view3dStatus) {
        view3dStatus.textContent = 'SHORT CIRCUIT ARC!';
        view3dStatus.className = 'status-indicator alert';
      }
    } else if (state.fenceStatus === 'WARNING 2' || state.touchObject === 'animal') {
      wireGlowColor = '#f97316';
      pulseSpeed = 4.5;
      if (view3dStatus) {
        view3dStatus.textContent = 'INTRUSION / SURGE ACTIVE';
        view3dStatus.className = 'status-indicator warning';
      }
    } else if (state.fenceStatus === 'WARNING 1' || state.touchObject === 'branch') {
      wireGlowColor = '#eab308';
      pulseSpeed = 3.5;
      if (view3dStatus) {
        view3dStatus.textContent = 'VOLTAGE SPIKE DETECTED';
        view3dStatus.className = 'status-indicator warning';
      }
    } else {
      wireGlowColor = '#10b981';
      pulseSpeed = 2;
      if (view3dStatus) {
        view3dStatus.textContent = 'LIVE CURRENT ACTIVE';
        view3dStatus.className = 'status-indicator active';
      }
    }

    // 6. Render Wires
    for (let s = 0; s < NUM_STRANDS; s++) {
      const p1Y = posts[0].y - (posts[0].height * 0.15) - (s * (posts[0].height * 0.14));
      const p2Y = posts[1].y - (posts[1].height * 0.15) - (s * (posts[1].height * 0.14));
      const p3Y = posts[2].y - (posts[2].height * 0.15) - (s * (posts[2].height * 0.14));

      ctx.shadowColor = wireGlowColor;
      ctx.shadowBlur = state.fenceStatus === 'POWER OFF' ? 0 : 8;
      ctx.strokeStyle = wireGlowColor;
      ctx.lineWidth = 2.2;

      ctx.beginPath();
      ctx.moveTo(posts[0].x, p1Y);
      ctx.lineTo(posts[1].x, p2Y);
      ctx.lineTo(posts[2].x, p3Y);
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (pulseSpeed > 0) {
        pulseOffset = (pulseOffset + pulseSpeed * 0.05) % 100;
        ctx.fillStyle = '#ffffff';

        for (let i = 0; i <= 6; i++) {
          let progress = ((i * 16.6) + pulseOffset) % 100;
          let t = progress / 100;

          let px, py;
          if (t < 0.5) {
            let segT = t * 2;
            px = posts[0].x + (posts[1].x - posts[0].x) * segT;
            py = p1Y + (p2Y - p1Y) * segT;
          } else {
            let segT = (t - 0.5) * 2;
            px = posts[1].x + (posts[2].x - posts[1].x) * segT;
            py = p2Y + (p3Y - p2Y) * segT;
          }

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // 7. Render 3D Objects & Arc Sparks
    let sparkX = null, sparkY = null;

    if (state.touchObject === 'branch') {
      const contactX = posts[1].x - 40;
      const contactY = posts[1].y - posts[1].height * 0.65;
      sparkX = contactX;
      sparkY = contactY;

      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(contactX - 50, contactY - 55);
      ctx.lineTo(contactX + 10, contactY + 10);
      ctx.stroke();

      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(contactX - 45, contactY - 50, 10, 0, Math.PI * 2);
      ctx.arc(contactX - 30, contactY - 35, 9, 0, Math.PI * 2);
      ctx.fill();

    } else if (state.touchObject === 'animal' || state.animalIntrusion) {
      const contactX = posts[1].x + 30;
      const contactY = posts[1].y - posts[1].height * 0.28;
      sparkX = contactX;
      sparkY = contactY;

      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.ellipse(contactX, contactY + 12, 22, 14, -0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '26px sans-serif';
      ctx.fillText(state.animalIntrusion ? state.animalIntrusion.avatar : '🐗', contactX - 14, contactY + 18);

    } else if (state.touchObject === 'metal') {
      const contactX = posts[1].x - 10;
      const contactY = posts[1].y - posts[1].height * 0.45;
      sparkX = contactX;
      sparkY = contactY;

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(contactX - 15, contactY - 40);
      ctx.lineTo(contactX + 15, contactY + 40);
      ctx.stroke();

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(contactX - 15, contactY - 40);
      ctx.lineTo(contactX + 15, contactY + 40);
      ctx.stroke();
    }

    if (sparkX !== null && sparkY !== null && state.fenceStatus !== 'POWER OFF') {
      createSparks(sparkX, sparkY);
      renderSparks();
    }

    animationFrameId = requestAnimationFrame(draw3dFenceScene);
  }

  function createSparks(cx, cy) {
    if (sparkParticles.length < 25) {
      for (let i = 0; i < 4; i++) {
        sparkParticles.push({
          x: cx,
          y: cy,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8,
          life: 1.0,
          color: Math.random() > 0.3 ? '#fef08a' : '#38bdf8'
        });
      }
    }
  }

  function renderSparks() {
    for (let i = sparkParticles.length - 1; i >= 0; i--) {
      let p = sparkParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.08;

      if (p.life <= 0) {
        sparkParticles.splice(i, 1);
        continue;
      }

      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, 3 * p.life), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
  }

    // =========================================================
    // --- AI FIELD CAMERA SURVEILLANCE & COMPUTER VISION ENGINE ---
    // =========================================================

    const btnOpenAiCamModal = document.getElementById('btnOpenAiCamModal');
    const aiCameraModal = document.getElementById('aiCameraModal');
    const btnCloseAiCamModalX = document.getElementById('btnCloseAiCamModalX');
    const btnCloseCamModal = document.getElementById('btnCloseCamModal');
    const btnRequestCamAccess = document.getElementById('btnRequestCamAccess');
    const camStatusDot = document.getElementById('camStatusDot');
    const camStatusText = document.getElementById('camStatusText');
    const camSecurityTip = document.getElementById('camSecurityTip');
    const btnCamChannelWebcam = document.getElementById('btnCamChannelWebcam');
    const btnToggleThermal = document.getElementById('btnToggleThermal');
    const btnToggleNightVision = document.getElementById('btnToggleNightVision');
    const btnFlipCam = document.getElementById('btnFlipCam');
    const btnSnapCam = document.getElementById('btnSnapCam');
    const btnToggleWebcam = document.getElementById('btnToggleWebcam');
    const webcamVideo = document.getElementById('webcamVideo');
    const camSnapshotFlash = document.getElementById('camSnapshotFlash');
    const btnTriggerCamScan = document.getElementById('btnTriggerCamScan');
    const btnSimulateBoarInCam = document.getElementById('btnSimulateBoarInCam');
    const btnSimulateHumanInCam = document.getElementById('btnSimulateHumanInCam');
    const selectCamAiMode = document.getElementById('selectCamAiMode');
    const camMotionBadge = document.getElementById('camMotionBadge');
    const camMotionLevel = document.getElementById('camMotionLevel');
    const camMotionVal = document.getElementById('camMotionVal');
    const aiCamCanvas = document.getElementById('aiCamCanvas');
    const aiCamCtx = aiCamCanvas ? aiCamCanvas.getContext('2d') : null;
    const camTagText = document.getElementById('camTagText');
    const camFpsText = document.getElementById('camFpsText');
    const camAiDetectionBadge = document.getElementById('camAiDetectionBadge');
    const camChannelBtns = document.querySelectorAll('.cam-channel-btn');

    state.aiCam = {
      activeCam: 1, // 1, 2, 3, 4, or 'webcam'
      thermalMode: false,
      nightVisionMode: false,
      mirrored: true,
      webcamActive: false,
      webcamStream: null,
      webcamPermissionState: 'prompt', // 'granted', 'denied', 'prompt', 'unsupported'
      detectedObject: null,
      targetFilter: 'both', // 'both', 'human', 'animal'
      motionIntensity: 0,
      scanActive: false,
      scanLineY: 0
    };

    const camChannelsInfo = {
      1: { name: "CAM 1: North Paddy Field Perimeter", zone: "Field Zone 1 (North)" },
      2: { name: "CAM 2: East Orchard & Crop Rows", zone: "Field Zone 2 (East)" },
      3: { name: "CAM 3: South Perimeter Gate & Fence", zone: "Field Zone 3 (South)" },
      4: { name: "CAM 4: West Solar Power Grid", zone: "Field Zone 4 (West)" },
      'webcam': { name: "💻 LIVE LAPTOP WEBCAM (DIRECT HARDWARE STREAM)", zone: "Device Camera" }
    };

    function resizeAiCamCanvas() {
      if (!aiCamCanvas) return;
      const wrapper = aiCamCanvas.parentElement;
      const cw = (wrapper && wrapper.clientWidth > 100) ? wrapper.clientWidth : 720;
      const ch = (wrapper && wrapper.clientHeight > 100) ? wrapper.clientHeight : 380;
      aiCamCanvas.width = cw;
      aiCamCanvas.height = ch;
    }
    window.addEventListener('resize', resizeAiCamCanvas);

    function updateCameraStatusBanner() {
      const isSecureContext = window.isSecureContext || 
                              window.location.hostname === 'localhost' || 
                              window.location.hostname === '127.0.0.1' || 
                              window.location.protocol === 'https:';

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (camStatusDot) camStatusDot.className = 'cam-status-dot denied';
        if (camStatusText) {
          if (!isSecureContext) {
            const activePort = window.location.port || '8001';
            const localUrl = `http://localhost:${activePort}/index.html`;
            camStatusText.innerHTML = `⚠️ Laptop Webcam requires Secure Context (<a href="${localUrl}" class="localhost-link">localhost:${activePort}</a>)`;
          } else {
            camStatusText.textContent = 'Laptop Hardware Camera: Browser API Not Supported';
          }
        }
        if (camSecurityTip) camSecurityTip.style.display = 'block';
        if (btnToggleWebcam) {
          btnToggleWebcam.textContent = '📷 Webcam: N/A';
          btnToggleWebcam.classList.remove('active');
        }
        return;
      }

      if (state.aiCam.webcamActive) {
        if (camStatusDot) camStatusDot.className = 'cam-status-dot active';
        if (camStatusText) camStatusText.textContent = '🟢 Laptop Webcam Hardware: CONNECTED & STREAMING';
        if (btnRequestCamAccess) btnRequestCamAccess.textContent = '🛑 Stop Laptop Camera';
        if (btnToggleWebcam) {
          btnToggleWebcam.textContent = '📷 Webcam: ON';
          btnToggleWebcam.classList.add('active');
        }
      } else if (state.aiCam.webcamPermissionState === 'denied') {
        if (camStatusDot) camStatusDot.className = 'cam-status-dot denied';
        if (camStatusText) camStatusText.textContent = '🔴 Laptop Camera: Access Denied. Click camera icon in browser URL bar to Allow.';
        if (btnRequestCamAccess) btnRequestCamAccess.textContent = '🔄 Retry Camera Access';
        if (btnToggleWebcam) {
          btnToggleWebcam.textContent = '📷 Webcam: BLOCKED';
          btnToggleWebcam.classList.remove('active');
        }
      } else {
        if (camStatusDot) camStatusDot.className = 'cam-status-dot';
        if (camStatusText) camStatusText.textContent = '🟡 Laptop Camera: Ready (Standby) — Click Allow to Activate';
        if (btnRequestCamAccess) btnRequestCamAccess.textContent = '🔓 Allow / Start Laptop Camera';
        if (btnToggleWebcam) {
          btnToggleWebcam.textContent = '📷 Webcam: OFF';
          btnToggleWebcam.classList.remove('active');
        }
      }
    }

    async function startWebcamStream(userInitiated = false) {
      const isSecureContext = window.isSecureContext || 
                              window.location.hostname === 'localhost' || 
                              window.location.hostname === '127.0.0.1' || 
                              window.location.protocol === 'https:';

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        state.aiCam.webcamPermissionState = 'unsupported';
        updateCameraStatusBanner();
        if (userInitiated) {
          if (!isSecureContext) {
            const activePort = window.location.port || '8001';
            alert(`Physical laptop camera hardware access requires a secure origin (http://localhost:${activePort}/index.html or HTTPS). Modern browsers block webcams on LAN IP addresses.`);
          } else {
            alert("Camera API is not supported on this device/browser.");
          }
        }
        return false;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user'
          },
          audio: false
        });

        state.aiCam.webcamStream = stream;
        if (webcamVideo) {
          webcamVideo.srcObject = stream;
          await webcamVideo.play();
        }
        state.aiCam.webcamActive = true;
        state.aiCam.webcamPermissionState = 'granted';
        state.aiCam.activeCam = 'webcam';

        // Switch active channel button in UI
        camChannelBtns.forEach(b => {
          if (b.getAttribute('data-cam') === 'webcam') b.classList.add('active');
          else b.classList.remove('active');
        });

        if (camTagText) camTagText.textContent = camChannelsInfo['webcam'].name;
        updateCameraStatusBanner();

        addLog('Hardware Camera', 'Laptop physical webcam stream initialized with live computer vision.', 'tag-normal', '💻 Hardware');
        return true;
      } catch (err) {
        console.warn("Camera access failed:", err);
        state.aiCam.webcamActive = false;
        state.aiCam.webcamPermissionState = 'denied';
        updateCameraStatusBanner();

        if (userInitiated) {
          if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
            alert("Camera permission was denied. Please click the lock or camera icon in your browser's address bar, set Camera to 'Allow', and refresh.");
          } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
            alert("No physical camera device was detected on this laptop/PC. Falling back to Simulated CCTV Feeds.");
          } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
            alert("The camera is currently occupied by another application (Zoom, Teams, or another tab). Please release it and retry.");
          } else {
            alert(`Camera access error: ${err.message || err.name}`);
          }
        }
        return false;
      }
    }

    function stopWebcamStream() {
      if (state.aiCam.webcamStream) {
        state.aiCam.webcamStream.getTracks().forEach(track => track.stop());
        state.aiCam.webcamStream = null;
      }
      state.aiCam.webcamActive = false;
      if (webcamVideo) {
        webcamVideo.srcObject = null;
      }
      updateCameraStatusBanner();

      if (state.aiCam.activeCam === 'webcam') {
        state.aiCam.activeCam = 1;
        camChannelBtns.forEach(b => {
          if (b.getAttribute('data-cam') === '1') b.classList.add('active');
          else b.classList.remove('active');
        });
        if (camTagText) camTagText.textContent = camChannelsInfo[1].name;
      }
    }

    async function toggleWebcamStream(silent = false) {
      if (state.aiCam.webcamActive) {
        stopWebcamStream();
      } else {
        await startWebcamStream(!silent);
      }
    }

    let aiCamAnimFrameId = null;

    function playShutterSound() {
      if (!audioCtx) return;
      try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
      } catch(e) {}
    }

    function takeCameraSnapshot() {
      initAudio();
      if (!aiCamCanvas) return;

      if (camSnapshotFlash) {
        camSnapshotFlash.classList.add('flash');
        setTimeout(() => camSnapshotFlash.classList.remove('flash'), 120);
      }

      playShutterSound();

      const camName = camChannelsInfo[state.aiCam.activeCam] ? camChannelsInfo[state.aiCam.activeCam].name : `CAM ${state.aiCam.activeCam}`;
      const timestamp = getTimestamp();

      let dataUrl = '';
      try {
        dataUrl = aiCamCanvas.toDataURL('image/jpeg', 0.5);
      } catch (e) {}

      backendApi.saveCameraSnapshot(camName, dataUrl);

      addLog('Camera Snapshot', `📸 Snapshot captured from ${camName} at ${timestamp}. Frame archived to SQLite database.`, 'tag-normal', '📸 Operator');
      showSmsToast(`📸 Camera Snapshot captured from ${camName}!`);
    }

    function drawAiCameraFeed() {
      if (!aiCamCtx || !aiCamCanvas) return;
      if (aiCameraModal && aiCameraModal.classList.contains('hidden')) {
        aiCamAnimFrameId = null;
        return;
      }

      const w = aiCamCanvas.width;
      const h = aiCamCanvas.height;
      const isThermal = state.aiCam.thermalMode;
      const isNVG = state.aiCam.nightVisionMode;
      const isWebcamFeed = (state.aiCam.activeCam === 'webcam' || (state.aiCam.webcamActive && state.aiCam.activeCam === 'webcam'));

      aiCamCtx.save();

      // 1. Clear background & Draw Base Video / Simulation
      if (isWebcamFeed && webcamVideo && webcamVideo.readyState >= 2) {
        if (state.aiCam.mirrored) {
          aiCamCtx.translate(w, 0);
          aiCamCtx.scale(-1, 1);
        }
        aiCamCtx.drawImage(webcamVideo, 0, 0, w, h);
        aiCamCtx.restore();
        aiCamCtx.save();

        if (isThermal) {
          aiCamCtx.fillStyle = 'rgba(147, 51, 234, 0.45)';
          aiCamCtx.fillRect(0, 0, w, h);
          aiCamCtx.fillStyle = 'rgba(239, 68, 68, 0.2)';
          aiCamCtx.fillRect(0, 0, w, h);
        } else if (isNVG) {
          aiCamCtx.fillStyle = 'rgba(34, 197, 94, 0.35)';
          aiCamCtx.fillRect(0, 0, w, h);
        }
      } else if (isWebcamFeed && state.aiCam.webcamActive) {
        ctxStandardCamBackground(aiCamCtx, w, h, 'webcam');
        aiCamCtx.fillStyle = '#38bdf8';
        aiCamCtx.font = 'bold 15px Inter, sans-serif';
        aiCamCtx.textAlign = 'center';
        aiCamCtx.fillText('⏳ Connecting to Laptop Hardware Camera Stream...', w * 0.5, h * 0.5);
        aiCamCtx.textAlign = 'left';
      } else if (isThermal) {
        ctxThermalBackground(aiCamCtx, w, h);
        renderCamEnvironment(aiCamCtx, w, h, state.aiCam.activeCam, isThermal, isNVG);
      } else if (isNVG) {
        ctxNightVisionBackground(aiCamCtx, w, h);
        renderCamEnvironment(aiCamCtx, w, h, state.aiCam.activeCam, isThermal, isNVG);
      } else {
        ctxStandardCamBackground(aiCamCtx, w, h, state.aiCam.activeCam);
        renderCamEnvironment(aiCamCtx, w, h, state.aiCam.activeCam, isThermal, isNVG);
      }

      aiCamCtx.restore();

      // 2. Render AI Scanline
      state.aiCam.scanLineY = (state.aiCam.scanLineY + 2.5) % h;
      aiCamCtx.strokeStyle = isThermal ? 'rgba(234, 179, 8, 0.5)' : (isNVG ? 'rgba(74, 222, 128, 0.6)' : 'rgba(34, 197, 94, 0.4)');
      aiCamCtx.lineWidth = 2;
      aiCamCtx.beginPath();
      aiCamCtx.moveTo(0, state.aiCam.scanLineY);
      aiCamCtx.lineTo(w, state.aiCam.scanLineY);
      aiCamCtx.stroke();

      // Scan gradient trail
      const grad = aiCamCtx.createLinearGradient(0, state.aiCam.scanLineY - 30, 0, state.aiCam.scanLineY);
      grad.addColorStop(0, 'rgba(34, 197, 94, 0)');
      grad.addColorStop(1, isThermal ? 'rgba(234, 179, 8, 0.15)' : 'rgba(34, 197, 94, 0.15)');
      aiCamCtx.fillStyle = grad;
      aiCamCtx.fillRect(0, Math.max(0, state.aiCam.scanLineY - 30), w, 30);

      // 3. Render Object Detections (Wild Boar or Operator tracking on webcam)
      if (state.aiCam.detectedObject) {
        renderAiObjectDetection(aiCamCtx, w, h, state.aiCam.detectedObject, isThermal, isNVG);
      } else if (isWebcamFeed && state.aiCam.webcamActive && webcamVideo && webcamVideo.readyState >= 2) {
        renderWebcamAiTracking(aiCamCtx, w, h, isThermal, isNVG);
      }

      // 4. Render HUD Overlays (Corner Reticles, REC indicator, Camera metadata)
      renderCamHUD(aiCamCtx, w, h, state.aiCam.activeCam, isThermal, isNVG);

      aiCamAnimFrameId = requestAnimationFrame(drawAiCameraFeed);
    }

    const camBackdropImages = {
      1: new Image(),
      2: new Image(),
      3: new Image(),
      4: new Image()
    };
    camBackdropImages[1].src = 'images/wildlife_deterrent.jpg';
    camBackdropImages[2].src = 'images/hero_smart_fence.jpg';
    camBackdropImages[3].src = 'images/hero_smart_fence.jpg';
    camBackdropImages[4].src = 'images/solar_energizer_station.jpg';

    function drawImageCover(ctx, img, targetW, targetH) {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;
      const scale = Math.max(targetW / iw, targetH / ih);
      const sw = iw * scale;
      const sh = ih * scale;
      const dx = (targetW - sw) / 2;
      const dy = (targetH - sh) / 2;
      ctx.drawImage(img, dx, dy, sw, sh);
    }

    function ctxThermalBackground(ctx, w, h) {
      const camId = state.aiCam.activeCam;
      const img = camBackdropImages[camId];
      if (img && img.complete && img.naturalWidth > 0) {
        drawImageCover(ctx, img, w, h);
        ctx.fillStyle = 'rgba(147, 51, 234, 0.42)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(239, 68, 68, 0.32)';
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = '#090514';
        ctx.fillRect(0, 0, w, h);
        const groundGrad = ctx.createLinearGradient(0, h * 0.4, 0, h);
        groundGrad.addColorStop(0, '#1e1b4b');
        groundGrad.addColorStop(0.5, '#31103f');
        groundGrad.addColorStop(1, '#4c0519');
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, h * 0.4, w, h * 0.6);
      }
    }

    function ctxNightVisionBackground(ctx, w, h) {
      const camId = state.aiCam.activeCam;
      const img = camBackdropImages[camId];
      if (img && img.complete && img.naturalWidth > 0) {
        drawImageCover(ctx, img, w, h);
        ctx.fillStyle = 'rgba(21, 128, 61, 0.45)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(4, 29, 15, 0.42)';
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = '#041d0f';
        ctx.fillRect(0, 0, w, h);
        const groundGrad = ctx.createLinearGradient(0, h * 0.4, 0, h);
        groundGrad.addColorStop(0, '#06371c');
        groundGrad.addColorStop(0.5, '#0b4a26');
        groundGrad.addColorStop(1, '#052312');
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, h * 0.4, w, h * 0.6);
      }
    }

    function ctxStandardCamBackground(ctx, w, h, camId) {
      const img = camBackdropImages[camId];
      if (img && img.complete && img.naturalWidth > 0) {
        ctx.save();
        ctx.filter = 'brightness(0.72) contrast(1.12)';
        drawImageCover(ctx, img, w, h);
        ctx.restore();
        ctx.fillStyle = 'rgba(6, 18, 14, 0.38)';
        ctx.fillRect(0, 0, w, h);
      } else {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, '#06120e');
        bgGrad.addColorStop(1, '#020b08');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);
      }
    }

    function renderCamEnvironment(ctx, w, h, camId, isThermal, isNVG) {
      // Draw grid lines
      ctx.strokeStyle = isThermal ? 'rgba(234, 179, 8, 0.08)' : (isNVG ? 'rgba(74, 222, 128, 0.12)' : 'rgba(34, 197, 94, 0.08)');
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw Channel-Specific Scenery
      if (camId === 1) {
        // North Paddy Field - Row lines
        ctx.strokeStyle = isThermal ? '#854d0e' : (isNVG ? '#22c55e' : '#15803d');
        ctx.lineWidth = 3;
        for (let i = -2; i <= 6; i++) {
          ctx.beginPath();
          ctx.moveTo(w * 0.5, h * 0.35);
          ctx.lineTo(i * (w / 4), h);
          ctx.stroke();
        }
      } else if (camId === 2) {
        // East Orchard Trees
        for (let i = 0; i < 4; i++) {
          const tx = 60 + i * 150;
          const ty = h * 0.45;
          ctx.fillStyle = isThermal ? '#9a3412' : (isNVG ? '#166534' : '#14532d');
          ctx.beginPath();
          ctx.arc(tx, ty, 35, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = isThermal ? '#78350f' : (isNVG ? '#052e16' : '#334155');
          ctx.fillRect(tx - 6, ty + 25, 12, 40);
        }
      } else if (camId === 3) {
        // South Gate & Fence Strands
        ctx.strokeStyle = isThermal ? '#eab308' : (isNVG ? '#86efac' : '#38bdf8');
        ctx.lineWidth = 2;
        for (let s = 0; s < 5; s++) {
          let yPos = h * 0.4 + s * 22;
          ctx.beginPath();
          ctx.moveTo(0, yPos);
          ctx.lineTo(w, yPos);
          ctx.stroke();
        }
        ctx.fillStyle = isThermal ? '#f97316' : (isNVG ? '#14532d' : '#64748b');
        ctx.fillRect(w * 0.2, h * 0.3, 14, h * 0.6);
        ctx.fillRect(w * 0.8, h * 0.3, 14, h * 0.6);
      } else if (camId === 4) {
        // West Solar Panels
        ctx.fillStyle = isThermal ? '#3b0764' : (isNVG ? '#064e3b' : '#1e293b');
        ctx.strokeStyle = isThermal ? '#eab308' : (isNVG ? '#4ade80' : '#22c55e');
        ctx.lineWidth = 1.5;
        for (let p = 0; p < 3; p++) {
          const px = 40 + p * 180;
          ctx.fillRect(px, h * 0.45, 150, 75);
          ctx.strokeRect(px, h * 0.45, 150, 75);
        }
      }
    }

    const motionCanvas = document.createElement('canvas');
    const motionCtx = motionCanvas.getContext('2d', { willReadFrequently: true });
    motionCanvas.width = 64;
    motionCanvas.height = 48;
    let prevMotionFrame = null;
    let lastMotionCheckTime = 0;
    let webcamMotionSmooth = { x: 0, y: 0, w: 0, h: 0, intensity: 0, active: false };

    function analyzeWebcamMotion(video, w, h) {
      const now = Date.now();
      if (now - lastMotionCheckTime < 80) return;
      lastMotionCheckTime = now;

      try {
        motionCtx.drawImage(video, 0, 0, 64, 48);
        const currData = motionCtx.getImageData(0, 0, 64, 48);
        const currPixels = currData.data;

        if (prevMotionFrame) {
          const prevPixels = prevMotionFrame.data;
          let diffCount = 0;
          let minX = 64, minY = 48, maxX = 0, maxY = 0;

          for (let y = 0; y < 48; y++) {
            for (let x = 0; x < 64; x++) {
              const idx = (y * 64 + x) * 4;
              const d = Math.abs(currPixels[idx] - prevPixels[idx]) +
                        Math.abs(currPixels[idx + 1] - prevPixels[idx + 1]) +
                        Math.abs(currPixels[idx + 2] - prevPixels[idx + 2]);
              if (d > 45) {
                diffCount++;
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
              }
            }
          }

          const rawIntensity = Math.min(100, Math.round((diffCount / 180) * 100));
          webcamMotionSmooth.intensity = webcamMotionSmooth.intensity * 0.65 + rawIntensity * 0.35;
          state.aiCam.motionIntensity = Math.round(webcamMotionSmooth.intensity);

          if (camMotionLevel && camMotionVal) {
            camMotionLevel.style.width = Math.min(100, state.aiCam.motionIntensity) + '%';
            camMotionVal.textContent = state.aiCam.motionIntensity + '%';
            if (state.aiCam.motionIntensity > 35) {
              camMotionLevel.style.backgroundColor = '#ef4444';
            } else if (state.aiCam.motionIntensity > 15) {
              camMotionLevel.style.backgroundColor = '#f59e0b';
            } else {
              camMotionLevel.style.backgroundColor = '#22c55e';
            }
          }

          if (diffCount > 20 && minX < maxX && minY < maxY) {
            const targetX = (minX / 64) * w;
            const targetY = (minY / 48) * h;
            const targetW = Math.max(90, ((maxX - minX) / 64) * w);
            const targetH = Math.max(120, ((maxY - minY) / 48) * h);

            webcamMotionSmooth.x = webcamMotionSmooth.x * 0.6 + targetX * 0.4;
            webcamMotionSmooth.y = webcamMotionSmooth.y * 0.6 + targetY * 0.4;
            webcamMotionSmooth.w = webcamMotionSmooth.w * 0.6 + targetW * 0.4;
            webcamMotionSmooth.h = webcamMotionSmooth.h * 0.6 + targetH * 0.4;
            webcamMotionSmooth.active = true;
          } else {
            webcamMotionSmooth.active = false;
          }
        }

        prevMotionFrame = currData;
      } catch (err) {}
    }

    function renderWebcamAiTracking(ctx, w, h, isThermal, isNVG) {
      if (webcamVideo && webcamVideo.readyState >= 2) {
        analyzeWebcamMotion(webcamVideo, w, h);
      }

      const hasMotion = webcamMotionSmooth.intensity > 18 && webcamMotionSmooth.active;
      const filterAllowsHuman = state.aiCam.targetFilter !== 'animal';

      let bx = w * 0.32;
      let by = h * 0.22;
      let bw = w * 0.36;
      let bh = h * 0.58;

      if (hasMotion) {
        bx = webcamMotionSmooth.x;
        by = webcamMotionSmooth.y;
        bw = webcamMotionSmooth.w;
        bh = webcamMotionSmooth.h;
      }

      const pulse = Math.sin(Date.now() / 150) * 0.25 + 0.75;

      if (hasMotion && filterAllowsHuman) {
        ctx.strokeStyle = `rgba(245, 158, 11, ${pulse})`;
        ctx.lineWidth = 3;
        ctx.strokeRect(bx, by, bw, bh);

        const clen = 18;
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(bx, by + clen); ctx.lineTo(bx, by); ctx.lineTo(bx + clen, by); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + bw - clen, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + clen); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, by + bh - clen); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + clen, by + bh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + bw - clen, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + bh - clen); ctx.stroke();

        ctx.fillStyle = '#d97706';
        const tagW = Math.max(bw, 275);
        ctx.fillRect(bx, by - 26, tagW, 24);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(`🚶 HUMAN MOVEMENT [${state.aiCam.motionIntensity}%] (98.9% CONF)`, bx + 6, by - 10);

        if (camAiDetectionBadge && !state.aiCam.detectedObject) {
          camAiDetectionBadge.textContent = `🚨 AI MOTION: HUMAN MOVEMENT DETECTED (${state.aiCam.motionIntensity}% INTENSITY)`;
          camAiDetectionBadge.className = 'cam-ai-detection-badge alert-human';
        }
      } else {
        ctx.strokeStyle = isThermal ? '#fbbf24' : (isNVG ? '#4ade80' : '#38bdf8');
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, bw, bh);

        const clen = 16;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(bx, by + clen); ctx.lineTo(bx, by); ctx.lineTo(bx + clen, by); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + bw - clen, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + clen); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, by + bh - clen); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + clen, by + bh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + bw - clen, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + bh - clen); ctx.stroke();

        ctx.fillStyle = 'rgba(2, 132, 199, 0.9)';
        ctx.fillRect(bx, by - 24, 210, 22);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText('👤 HUMAN OPERATOR [STATIONARY]', bx + 6, by - 8);

        if (camAiDetectionBadge && !state.aiCam.detectedObject) {
          camAiDetectionBadge.textContent = 'STATUS: CLEAR (AI PERIMETER SCAN ACTIVE)';
          camAiDetectionBadge.className = 'cam-ai-detection-badge';
        }
      }
    }

    function renderAiObjectDetection(ctx, w, h, obj, isThermal, isNVG) {
      if (obj.targetType === 'human') {
        const elapsed = (Date.now() - (obj.startTime || Date.now())) / 25;
        const walkX = (w * 0.18) + (elapsed % (w * 0.64));
        const walkY = h * 0.40;
        const bw = 90;
        const bh = 140;

        const pulse = Math.sin(Date.now() / 150) * 0.3 + 0.7;
        ctx.strokeStyle = `rgba(217, 119, 6, ${pulse})`;
        ctx.lineWidth = 3;
        ctx.strokeRect(walkX, walkY, bw, bh);

        const clen = 16;
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(walkX, walkY + clen); ctx.lineTo(walkX, walkY); ctx.lineTo(walkX + clen, walkY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(walkX + bw - clen, walkY); ctx.lineTo(walkX + bw, walkY); ctx.lineTo(walkX + bw, walkY + clen); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(walkX, walkY + bh - clen); ctx.lineTo(walkX, walkY + bh); ctx.lineTo(walkX + clen, walkY + bh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(walkX + bw - clen, walkY + bh); ctx.lineTo(walkX + bw, walkY + bh); ctx.lineTo(walkX + bw, walkY + bh - clen); ctx.stroke();

        ctx.fillStyle = isThermal ? '#facc15' : (isNVG ? '#86efac' : '#f59e0b');
        ctx.shadowColor = isThermal ? '#f97316' : '#d97706';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(walkX + bw * 0.5, walkY + 28, 16, 0, Math.PI * 2);
        ctx.ellipse(walkX + bw * 0.5, walkY + 75, 20, 32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '36px sans-serif';
        ctx.fillText('🚶', walkX + bw * 0.28, walkY + 80);

        ctx.fillStyle = '#d97706';
        ctx.fillRect(walkX, walkY - 26, bw + 75, 24);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(`🚨 ${obj.type} [${obj.confidence}]`, walkX + 6, walkY - 10);

      } else {
        const bx = w * 0.38;
        const by = h * 0.42;
        const bw = 140;
        const bh = 95;

        const pulse = Math.sin(Date.now() / 150) * 0.3 + 0.7;
        ctx.strokeStyle = `rgba(239, 68, 68, ${pulse})`;
        ctx.lineWidth = 3;
        ctx.strokeRect(bx, by, bw, bh);

        const clen = 18;
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(bx, by + clen); ctx.lineTo(bx, by); ctx.lineTo(bx + clen, by); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + bw - clen, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + clen); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx, by + bh - clen); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + clen, by + bh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx + bw - clen, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + bh - clen); ctx.stroke();

        ctx.fillStyle = isThermal ? '#facc15' : '#ef4444';
        ctx.shadowColor = isThermal ? '#f97316' : '#dc2626';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.ellipse(bx + bw * 0.5, by + bh * 0.55, 34, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '38px sans-serif';
        ctx.fillText('🐗', bx + bw * 0.32, by + bh * 0.68);

        ctx.fillStyle = '#ef4444';
        ctx.fillRect(bx, by - 26, bw + 40, 24);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(`🚨 ${obj.type} [${obj.confidence}]`, bx + 6, by - 10);
      }
    }

    function renderCamHUD(ctx, w, h, camId, isThermal, isNVG) {
      // 1. Viewport Corner Brackets
      ctx.strokeStyle = isThermal ? '#f59e0b' : (isNVG ? '#4ade80' : '#22c55e');
      ctx.lineWidth = 2;
      const bLen = 20; const pad = 12;
      ctx.beginPath(); ctx.moveTo(pad, pad + bLen); ctx.lineTo(pad, pad); ctx.lineTo(pad + bLen, pad); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w - pad - bLen, pad); ctx.lineTo(w - pad, pad); ctx.lineTo(w - pad, pad + bLen); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad, h - pad - bLen); ctx.lineTo(pad, h - pad); ctx.lineTo(pad + bLen, h - pad); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w - pad - bLen, h - pad); ctx.lineTo(w - pad, h - pad); ctx.lineTo(w - pad, h - pad - bLen); ctx.stroke();

      // 2. REC Dot & Camera Header
      const recFlash = Math.floor(Date.now() / 500) % 2 === 0;
      ctx.fillStyle = recFlash ? '#ef4444' : '#991b1b';
      ctx.beginPath();
      ctx.arc(pad + 12, pad + 14, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isThermal ? '#fef08a' : (isNVG ? '#86efac' : '#ffffff');
      ctx.font = 'bold 12px monospace';
      const camLabel = camId === 'webcam' ? 'LAPTOP WEBCAM 01' : `CAM 0${camId}`;
      ctx.fillText(`REC [LIVE] ${camLabel} • 1080P HD`, pad + 24, pad + 18);

      // 3. Top-Right Mode Badge
      ctx.fillStyle = isThermal ? '#f59e0b' : (isNVG ? '#4ade80' : '#22c55e');
      ctx.font = 'bold 11px monospace';
      let modeText = '👁️ AI VISION: ONLINE';
      if (isThermal) modeText = '🔥 THERMAL IR MODE';
      else if (isNVG) modeText = '🟢 NVG NIGHT VISION';
      ctx.fillText(modeText, w - pad - 150, pad + 18);

      // 4. Bottom Timestamp
      const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.font = '11px monospace';
      ctx.fillText(`${nowStr} UTC`, pad + 6, h - pad - 6);

      // 5. Center Reticle Crosshair
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 15, h * 0.5); ctx.lineTo(w * 0.5 + 15, h * 0.5);
      ctx.moveTo(w * 0.5, h * 0.5 - 15); ctx.lineTo(w * 0.5, h * 0.5 + 15);
      ctx.stroke();
    }

    function openAiCamModal() {
      initAudio();
      if (aiCameraModal) {
        aiCameraModal.classList.remove('hidden');
        requestAnimationFrame(() => {
          resizeAiCamCanvas();
          if (!aiCamAnimFrameId) {
            drawAiCameraFeed();
          }
        });
        updateCameraStatusBanner();
        // Automatically attempt webcam connection if user hasn't denied
        if (!state.aiCam.webcamActive && state.aiCam.webcamPermissionState !== 'denied') {
          startWebcamStream(false);
        }
      }
    }

    function closeAiCamModal() {
      stopWebcamStream();
      if (aiCameraModal) {
        aiCameraModal.classList.add('hidden');
      }
      if (aiCamAnimFrameId) {
        cancelAnimationFrame(aiCamAnimFrameId);
        aiCamAnimFrameId = null;
      }
    }

    // Modal Control Listeners
    if (btnOpenAiCamModal) {
      btnOpenAiCamModal.addEventListener('click', openAiCamModal);
    }

    if (btnCloseAiCamModalX) btnCloseAiCamModalX.addEventListener('click', closeAiCamModal);
    if (btnCloseCamModal) btnCloseCamModal.addEventListener('click', closeAiCamModal);

    // Backdrop Click Closes Modal
    if (aiCameraModal) {
      aiCameraModal.addEventListener('click', (e) => {
        if (e.target === aiCameraModal) closeAiCamModal();
      });
    }

    // Request / Allow Camera Access Button
    if (btnRequestCamAccess) {
      btnRequestCamAccess.addEventListener('click', () => {
        initAudio();
        toggleWebcamStream(false);
      });
    }

    // Live Device Webcam Toggle Button
    if (btnToggleWebcam) {
      btnToggleWebcam.addEventListener('click', () => {
        initAudio();
        toggleWebcamStream(false);
      });
    }

    // Thermal Vision Toggle
    if (btnToggleThermal) {
      btnToggleThermal.addEventListener('click', () => {
        initAudio();
        state.aiCam.thermalMode = !state.aiCam.thermalMode;
        if (state.aiCam.thermalMode) {
          state.aiCam.nightVisionMode = false;
          if (btnToggleNightVision) {
            btnToggleNightVision.textContent = '🟢 NVG: OFF';
            btnToggleNightVision.classList.remove('active');
          }
          btnToggleThermal.textContent = '🔥 Thermal IR: ON';
          btnToggleThermal.classList.add('active');
        } else {
          btnToggleThermal.textContent = '🔥 Thermal IR: OFF';
          btnToggleThermal.classList.remove('active');
        }
      });
    }

    // Night Vision Toggle
    if (btnToggleNightVision) {
      btnToggleNightVision.addEventListener('click', () => {
        initAudio();
        state.aiCam.nightVisionMode = !state.aiCam.nightVisionMode;
        if (state.aiCam.nightVisionMode) {
          state.aiCam.thermalMode = false;
          if (btnToggleThermal) {
            btnToggleThermal.textContent = '🔥 Thermal IR: OFF';
            btnToggleThermal.classList.remove('active');
          }
          btnToggleNightVision.textContent = '🟢 NVG: ON';
          btnToggleNightVision.classList.add('active');
        } else {
          btnToggleNightVision.textContent = '🟢 NVG: OFF';
          btnToggleNightVision.classList.remove('active');
        }
      });
    }

    // Mirror / Flip Video Button
    if (btnFlipCam) {
      btnFlipCam.addEventListener('click', () => {
        initAudio();
        state.aiCam.mirrored = !state.aiCam.mirrored;
        if (state.aiCam.mirrored) {
          btnFlipCam.classList.add('active');
        } else {
          btnFlipCam.classList.remove('active');
        }
      });
    }

    // Snapshot Frame Button
    if (btnSnapCam) {
      btnSnapCam.addEventListener('click', takeCameraSnapshot);
    }

    // Camera Channel Switcher Buttons
    camChannelBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        initAudio();
        const camAttr = btn.getAttribute('data-cam');
        
        if (camAttr === 'webcam') {
          if (!state.aiCam.webcamActive) {
            startWebcamStream(true);
          } else {
            state.aiCam.activeCam = 'webcam';
            camChannelBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (camTagText) camTagText.textContent = camChannelsInfo['webcam'].name;
          }
          return;
        }

        const camId = parseInt(camAttr, 10);
        state.aiCam.activeCam = camId;

        camChannelBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const info = camChannelsInfo[camId];
        if (camTagText && info) {
          camTagText.textContent = info.name;
        }

        if (state.aiCam.detectedObject && state.aiCam.detectedObject.camId !== camId) {
          state.aiCam.detectedObject = null;
          if (camAiDetectionBadge) {
            camAiDetectionBadge.textContent = 'STATUS: CLEAR (AI SCANNING)';
            camAiDetectionBadge.className = 'cam-ai-detection-badge';
          }
        }
      });
    });

    // Run AI Deep Scan Button
    if (btnTriggerCamScan) {
      btnTriggerCamScan.addEventListener('click', () => {
        initAudio();
        btnTriggerCamScan.textContent = '⏳ Scanning Sector...';
        btnTriggerCamScan.disabled = true;

        setTimeout(() => {
          btnTriggerCamScan.textContent = '🔍 Run Deep AI Object Scan';
          btnTriggerCamScan.disabled = false;
          if (camAiDetectionBadge) {
            camAiDetectionBadge.textContent = 'STATUS: CLEAR (SCAN COMPLETE)';
            camAiDetectionBadge.className = 'cam-ai-detection-badge';
          }
          const camLabel = camChannelsInfo[state.aiCam.activeCam] ? camChannelsInfo[state.aiCam.activeCam].name : `CAM ${state.aiCam.activeCam}`;
          addLog('AI Cam Scan', `Sector scan complete on ${camLabel}. No perimeter thermal anomalies found.`, 'tag-normal', '🔍 AI Vision');
        }, 1500);
      });
    }

    // Simulate Boar Intrusion in Camera Button
    if (btnSimulateBoarInCam) {
      btnSimulateBoarInCam.addEventListener('click', () => {
        requireMobileControl(() => {
          initAudio();

          // Switch to Cam 1 for intrusion simulation
          state.aiCam.activeCam = 1;
          camChannelBtns.forEach(b => {
            if (b.getAttribute('data-cam') === '1') b.classList.add('active');
            else b.classList.remove('active');
          });

          if (camTagText) camTagText.textContent = camChannelsInfo[1].name;

          state.aiCam.detectedObject = {
            type: 'Wild Boar 🐗',
            confidence: '98.4%',
            camId: 1
          };

          if (camAiDetectionBadge) {
            camAiDetectionBadge.textContent = '🚨 INTRUSION: WILD BOAR DETECTED (98.4%)';
            camAiDetectionBadge.className = 'cam-ai-detection-badge alert';
          }

          // Trigger global system animal intrusion alert
          state.animalIntrusion = {
            type: 'Wild Boar 🐗',
            zone: 'Field Zone 1 (North Paddy Field)',
            avatar: '🐗',
            time: getTimestamp()
          };
          state.touchObject = 'animal';
          state.voltage = 8.8;

          const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);
          if (safetyAlertBox) {
            safetyAlertBox.className = 'alert-box alert-animal';
            safetyAlertIcon.textContent = '📹';
            safetyAlertTitle.textContent = '📹 AI Camera Intrusion Alert: Wild Boar 🐗';
            safetyAlertMessage.textContent = `CAM 1 (North Paddy Field): AI bounding box target locked! High voltage pulse energized & alert SMS sent to ${phoneStr}!`;
          }

          addLog('AI Cam Intrusion', `📹 CAM 1 target locked: Wild Boar (98.4% conf). Alarm siren dispatched.`, 'tag-animal', `📲 ${phoneStr} (${state.mobileAuth.ownerName})`);
          showSmsToast(`📹 CAM 1 AI Target Lock: Wild Boar breach in North Paddy Field!`);

          backendApi.recordCameraDetection({
            timestamp: getTimestamp(),
            camera_channel: 'CAM 1 (North Paddy Field)',
            target_type: 'Wild Boar 🐗',
            confidence: '98.4%',
            motion_intensity: 92,
            zone: 'Field Zone 1 (North Paddy Field)'
          });

          updateDashboard();
        }, 'AI Camera Intrusion Simulation');
      });
    }

    // Simulate Human Intruder / Trespasser Movement in Camera
    if (btnSimulateHumanInCam) {
      btnSimulateHumanInCam.addEventListener('click', () => {
        requireMobileControl(() => {
          initAudio();

          // Switch to Cam 3 (South Perimeter Gate)
          state.aiCam.activeCam = 3;
          camChannelBtns.forEach(b => {
            if (b.getAttribute('data-cam') === '3') b.classList.add('active');
            else b.classList.remove('active');
          });

          if (camTagText) camTagText.textContent = camChannelsInfo[3].name;

          state.aiCam.detectedObject = {
            type: 'Human Intruder 🚶',
            confidence: '99.2%',
            targetType: 'human',
            camId: 3,
            startTime: Date.now()
          };

          if (camAiDetectionBadge) {
            camAiDetectionBadge.textContent = '🚨 INTRUSION: HUMAN TRESPASSER DETECTED (99.2%)';
            camAiDetectionBadge.className = 'cam-ai-detection-badge alert alert-human';
          }

          // Trigger system perimeter alert
          state.humanIntrusion = {
            type: 'Human Intruder 🚶',
            zone: 'Field Zone 3 (South Perimeter Gate)',
            avatar: '🚶',
            time: getTimestamp()
          };
          state.touchObject = 'animal';
          state.voltage = 8.5;

          const phoneStr = formatPhoneDisplay(state.mobileAuth.phone);
          if (safetyAlertBox) {
            safetyAlertBox.className = 'alert-box alert-human';
            safetyAlertIcon.textContent = '📹';
            safetyAlertTitle.textContent = '📹 AI Camera Security Alert: Human Intrusion 🚶';
            safetyAlertMessage.textContent = `CAM 3 (South Perimeter Gate): AI Computer Vision locked onto human movement! Warning siren sounded & alert SMS dispatched to ${phoneStr}!`;
          }

          addLog('AI Human Detection', `📹 CAM 3 locked: Human Intruder (99.2% conf). Deterrent siren dispatched.`, 'tag-human', `📲 ${phoneStr} (${state.mobileAuth.ownerName})`);
          showSmsToast(`🚨 CAM 3 AI Security Lock: Human movement detected at South Gate!`);

          backendApi.recordCameraDetection({
            timestamp: getTimestamp(),
            camera_channel: 'CAM 3 (South Perimeter Gate)',
            target_type: 'Human Intruder 🚶',
            confidence: '99.2%',
            motion_intensity: 95,
            zone: 'Field Zone 3 (South Perimeter Gate)'
          });

          updateDashboard();
        }, 'AI Camera Human Intrusion Simulation');
      });
    }

    // AI Detection Target Filter Selector
    if (selectCamAiMode) {
      selectCamAiMode.addEventListener('change', (e) => {
        state.aiCam.targetFilter = e.target.value;
        const filterName = e.target.options[e.target.selectedIndex].text;
        addLog('AI Vision Filter', `AI Camera Detection Filter set to: ${filterName}`, 'tag-normal', '🔍 AI Vision');
      });
    }

  // Start 3D Animation Loop
  draw3dFenceScene();

  // Initialize Default Language and Dashboard
  applyLanguage('en');

  // Initialize Mobile Auth UI
  updateMobileAuthUI();

  // Initial render of dashboard
  updateDashboard();

  // --- SQLite Backend Real-Time Synchronization Engine ---
  async function initBackendSync() {
    const health = await backendApi.checkHealth();
    if (!health) {
      console.log("Backend offline or unreachable, running in client-side storage mode.");
      addLog('System Sync', `AgriShield Perimeter Grid Online. Authorized Mobile: ${formatPhoneDisplay(state.mobileAuth.phone)} (${state.mobileAuth.ownerName}).`, 'tag-normal', `📲 ${formatPhoneDisplay(state.mobileAuth.phone)}`, true);
      addLog('Energizer Status', 'Pulse cycle verified at 1.2 Hz (Standard Agricultural Compliance).', 'tag-normal', '⚡ Master Controller', true);
      return;
    }

    console.log("Connected to AgriShield FastAPI & SQLite Backend!");

    // 1. Restore Mobile Authorization from SQLite
    try {
      const mobileData = await backendApi.fetchMobileAuth();
      if (mobileData && mobileData.phone) {
        state.mobileAuth.isLoggedIn = Boolean(mobileData.is_logged_in);
        state.mobileAuth.phone = mobileData.phone;
        state.mobileAuth.ownerName = mobileData.owner_name || 'Kamalish R';
        state.mobileAuth.role = mobileData.role || 'Primary Farm Owner';
        updateMobileAuthUI();
      }
    } catch (e) {
      console.warn("Mobile auth fetch error:", e);
    }

    // 2. Restore System Status Telemetry from SQLite
    try {
      const statusData = await backendApi.fetchStatus();
      if (statusData) {
        if (typeof statusData.voltage === 'number') state.voltage = statusData.voltage;
        if (typeof statusData.breaker_open === 'number') state.breakerOpen = statusData.breaker_open === 1;
        if (typeof statusData.sound_enabled === 'number') state.soundEnabled = statusData.sound_enabled === 1;
        if (statusData.fence_status) state.fenceStatus = statusData.fence_status;
        if (statusData.touch_object) state.touchObject = statusData.touch_object;
        updateDashboard();
      }
    } catch (e) {
      console.warn("Status fetch error:", e);
    }

    // 3. Restore Notification Logs from SQLite
    try {
      const logsData = await backendApi.fetchLogs(50);
      if (logsData && logsData.length > 0) {
        state.logHistory = logsData.map(l => ({
          timestamp: l.timestamp,
          category: l.category,
          details: l.details,
          recipient: l.recipient,
          status: l.status,
          tagClass: l.tag_class || 'tag-normal'
        }));
        renderLogs();
      } else {
        // First-time DB initialization
        addLog('System Sync', `AgriShield Perimeter Grid Online. Authorized Mobile: ${formatPhoneDisplay(state.mobileAuth.phone)} (${state.mobileAuth.ownerName}).`, 'tag-normal', `📲 ${formatPhoneDisplay(state.mobileAuth.phone)}`);
        addLog('Energizer Status', 'Pulse cycle verified at 1.2 Hz (Standard Agricultural Compliance).', 'tag-normal', '⚡ Master Controller');
      }
    } catch (e) {
      console.warn("Logs fetch error:", e);
    }
  }

  // Trigger backend sync
  initBackendSync();

});

