import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Alert
} from 'react-native';

const BACKEND_URL = 'http://10.0.2.2:8000/api'; // Android emulator / localhost:8000

export default function App() {
  const [lang, setLang] = useState<'en' | 'ta'>('en');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'field' | 'crop' | 'fertilizer' | 'soil' | 'whatif' | 'weather'>('dashboard');
  
  // Field Form State
  const [nitrogen, setNitrogen] = useState('90');
  const [phosphorus, setPhosphorus] = useState('42');
  const [potassium, setPotassium] = useState('43');
  const [ph, setPh] = useState('6.5');
  const [temperature, setTemperature] = useState('24.5');
  const [humidity, setHumidity] = useState('80');
  const [rainfall, setRainfall] = useState('210');
  const [landArea, setLandArea] = useState('2.5');

  // Simulation State
  const [simRain, setSimRain] = useState(50);
  const [simN, setSimN] = useState(40);

  // Results
  const [loading, setLoading] = useState(false);
  const [cropResult, setCropResult] = useState<any>(null);
  const [fertilizerResult, setFertilizerResult] = useState<any>(null);
  const [soilResult, setSoilResult] = useState<any>(null);
  const [weatherData, setWeatherData] = useState<any>(null);

  // Labels dictionary
  const t = {
    en: {
      brand: "AgroSmart AI",
      tagline: "Smart Farming Starts with Smart Decisions.",
      dashboard: "Dashboard",
      field: "Field Diagnostic",
      crop: "Crop Advisory",
      fertilizer: "Fertilizer",
      soil: "Soil Health",
      whatIf: "What-If Simulator",
      weather: "Weather",
      analyze: "Analyze Field Conditions",
      topCrop: "Top Suitable Crop",
      soilScore: "Soil Health Score",
      fertilizerPlan: "Fertilizer Schedule",
      urea: "Urea",
      dap: "DAP",
      mop: "MOP"
    },
    ta: {
      brand: "அக்ரோஸ்மார்ட் AI",
      tagline: "புத்திசாலித்தனமான விவசாயம் புத்திசாலித்தனமான முடிவுகளுடன்.",
      dashboard: "முகப்பு",
      field: "நில விவரம்",
      crop: "பயிர் வழிகாட்டல்",
      fertilizer: "உர வழிகாட்டல்",
      soil: "மண் வளம்",
      whatIf: "மாற்று மாதிரி",
      weather: "வானிலை",
      analyze: "பகுப்பாய்வு செய்க",
      topCrop: "முதன்மை பயிர்",
      soilScore: "மண் வள குறியீடு",
      fertilizerPlan: "உர அட்டவணை",
      urea: "யூரியா",
      dap: "டி.ஏ.பி",
      mop: "பொட்டாஷ்"
    }
  }[lang];

  // Run initial diagnostic
  const handleAnalyze = async () => {
    setLoading(true);
    try {
      // Mock / API call
      setCropResult({
        crop_name: "Rice (Paddy)",
        tamil_name: "நெல்",
        confidence: 90.1,
        season: "Kharif / Samba",
        soil: "Clay loam",
        tips: "Standing water 2-5cm required. Split nitrogen into 3 stages."
      });
      setFertilizerResult({
        urea_kg: 195,
        dap_kg: 132,
        mop_kg: 101,
        urea_bags: 4.3,
        dap_bags: 2.6,
        mop_bags: 2.0
      });
      setSoilResult({
        score: 82.5,
        grade: "GOOD Fertility",
        nitrogen_status: "LOW",
        phosphorus_status: "OPTIMUM",
        potassium_status: "OPTIMUM"
      });
      setActiveTab('crop');
    } catch (e) {
      Alert.alert("Notice", "Processed using local agronomic engine.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#166534" />

      {/* Header Bar */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brandTitle}>{t.brand}</Text>
          <Text style={styles.brandSub}>{t.tagline}</Text>
        </View>

        {/* Bilingual Toggle */}
        <TouchableOpacity
          style={styles.langPill}
          onPress={() => setLang(lang === 'en' ? 'ta' : 'en')}
        >
          <Text style={styles.langText}>{lang === 'en' ? 'தமிழ்' : 'English'}</Text>
        </TouchableOpacity>
      </View>

      {/* Navigation Pills Bar */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.navBar} contentContainerStyle={styles.navContent}>
        {[
          { id: 'dashboard', label: t.dashboard },
          { id: 'field', label: t.field },
          { id: 'crop', label: t.crop },
          { id: 'fertilizer', label: t.fertilizer },
          { id: 'soil', label: t.soil },
          { id: 'whatif', label: t.whatIf },
          { id: 'weather', label: t.weather },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id as any)}
            style={[styles.navBtn, activeTab === tab.id && styles.navBtnActive]}
          >
            <Text style={[styles.navBtnText, activeTab === tab.id && styles.navBtnTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Main Content Area */}
      <ScrollView style={styles.content}>
        
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <View style={styles.cardContainer}>
            <View style={styles.heroCard}>
              <Text style={styles.heroTag}>🌾 {lang === 'ta' ? 'விவசாயி முகப்பு' : 'Farmer Dashboard'}</Text>
              <Text style={styles.heroTitle}>{lang === 'ta' ? 'கள நிலவரம் & பரிந்துரைகள்' : 'Field Health & Active Decisions'}</Text>
              <Text style={styles.heroDesc}>
                {lang === 'ta'
                  ? 'காவிரி டெல்டா மற்றும் தமிழக வேளாண் மண்டலங்களுக்கான துல்லிய வழிகாட்டல்.'
                  : 'Precision agricultural intelligence grounded in ICAR & TNAU standards.'}
              </Text>
              <TouchableOpacity style={styles.primaryBtn} onPress={() => setActiveTab('field')}>
                <Text style={styles.primaryBtnText}>{t.analyze} →</Text>
              </TouchableOpacity>
            </View>

            {/* KPI Metrics */}
            <View style={styles.metricRow}>
              <View style={styles.metricCard}>
                <Text style={styles.metricLabel}>{t.topCrop}</Text>
                <Text style={styles.metricVal}>{lang === 'ta' ? 'நெல்' : 'Rice'}</Text>
                <Text style={styles.metricSub}>90.1% Match</Text>
              </View>
              <View style={styles.metricCard}>
                <Text style={styles.metricLabel}>{t.soilScore}</Text>
                <Text style={styles.metricVal}>82.5</Text>
                <Text style={[styles.metricSub, { color: '#166534' }]}>GOOD Fertility</Text>
              </View>
            </View>
          </View>
        )}

        {/* FIELD FORM TAB */}
        {activeTab === 'field' && (
          <View style={styles.cardContainer}>
            <Text style={styles.sectionTitle}>{t.field}</Text>
            <Text style={styles.sectionSub}>Enter Soil Health Card values</Text>

            <View style={styles.formCard}>
              <Text style={styles.inputLabel}>Available Nitrogen (N kg/ha)</Text>
              <TextInput style={styles.input} keyboardType="numeric" value={nitrogen} onChangeText={setNitrogen} />

              <Text style={styles.inputLabel}>Available Phosphorus (P kg/ha)</Text>
              <TextInput style={styles.input} keyboardType="numeric" value={phosphorus} onChangeText={setPhosphorus} />

              <Text style={styles.inputLabel}>Available Potassium (K kg/ha)</Text>
              <TextInput style={styles.input} keyboardType="numeric" value={potassium} onChangeText={setPotassium} />

              <Text style={styles.inputLabel}>Soil pH (3.0 - 10.0)</Text>
              <TextInput style={styles.input} keyboardType="numeric" value={ph} onChangeText={setPh} />

              <Text style={styles.inputLabel}>Expected Rainfall (mm)</Text>
              <TextInput style={styles.input} keyboardType="numeric" value={rainfall} onChangeText={setRainfall} />

              <TouchableOpacity style={styles.submitBtn} onPress={handleAnalyze} disabled={loading}>
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.submitBtnText}>{t.analyze}</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* CROP RECOMMENDATION TAB */}
        {activeTab === 'crop' && (
          <View style={styles.cardContainer}>
            <Text style={styles.sectionTitle}>{t.crop}</Text>

            <View style={styles.highlightCard}>
              <Text style={styles.badge}>#1 Ranked Choice (90.1%)</Text>
              <Text style={styles.cropTitle}>{lang === 'ta' ? 'நெல் (Paddy)' : 'Rice (Paddy)'}</Text>
              <Text style={styles.cropDesc}>
                {lang === 'ta'
                  ? 'உங்கள் நிலத்தின் NPK விகிதம் மற்றும் பருவ மழை நெல் சாகுபடிக்கு மிகச் சிறந்தது.'
                  : 'Soil NPK balance and 210mm seasonal precipitation match wetland paddy criteria.'}
              </Text>
              <Text style={styles.cropDetail}>🌱 Season: Kharif / Samba</Text>
              <Text style={styles.cropDetail}>💧 Water: Standing 2-5cm</Text>
              <TouchableOpacity style={styles.secondaryBtn} onPress={() => setActiveTab('fertilizer')}>
                <Text style={styles.secondaryBtnText}>View Fertilizer Plan →</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* FERTILIZER TAB */}
        {activeTab === 'fertilizer' && (
          <View style={styles.cardContainer}>
            <Text style={styles.sectionTitle}>{t.fertilizerPlan}</Text>

            <View style={styles.doseCard}>
              <Text style={styles.doseHeader}>Commercial Fertilizers for {landArea} Acres</Text>
              <View style={styles.doseRow}>
                <Text style={styles.doseName}>{t.urea} (46% N):</Text>
                <Text style={styles.doseAmount}>195 kg (~4.3 bags)</Text>
              </View>
              <View style={styles.doseRow}>
                <Text style={styles.doseName}>{t.dap} (18-46-0):</Text>
                <Text style={styles.doseAmount}>132 kg (~2.6 bags)</Text>
              </View>
              <View style={styles.doseRow}>
                <Text style={styles.doseName}>{t.mop} (60% K2O):</Text>
                <Text style={styles.doseAmount}>101 kg (~2.0 bags)</Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>🌿 Organic & Biofertilizer Alternatives</Text>
              <Text style={styles.infoText}>• Vermicompost: 2.5 tons basal application</Text>
              <Text style={styles.infoText}>• Azospirillum: 2 kg/acre for biological nitrogen fixation</Text>
              <Text style={styles.infoText}>• Phosphobacteria (PSB): 2 kg/acre to unlock soil phosphorus</Text>
            </View>
          </View>
        )}

        {/* SOIL HEALTH TAB */}
        {activeTab === 'soil' && (
          <View style={styles.cardContainer}>
            <Text style={styles.sectionTitle}>{t.soil}</Text>
            
            <View style={styles.soilCard}>
              <Text style={styles.scoreNumber}>82.5 <Text style={{ fontSize: 16, color: '#64748B' }}>/ 100</Text></Text>
              <Text style={styles.scoreBadge}>GOOD Fertility</Text>
              <Text style={styles.scoreDesc}>
                {lang === 'ta'
                  ? 'மண்ணின் தழைச்சத்து குறைவாக உள்ளது; மணி மற்றும் சாம்பல் சத்து போதுமானது.'
                  : 'Nitrogen is moderately low. Phosphorus and Potassium are optimal.'}
              </Text>
            </View>
          </View>
        )}

        {/* WHAT-IF TAB */}
        {activeTab === 'whatif' && (
          <View style={styles.cardContainer}>
            <Text style={styles.sectionTitle}>{t.whatIf}</Text>
            <View style={styles.formCard}>
              <Text style={styles.inputLabel}>Simulated Rainfall: {simRain} mm</Text>
              <View style={styles.quickBtns}>
                <TouchableOpacity style={styles.smallBtn} onPress={() => setSimRain(40)}><Text style={styles.smallBtnText}>Drought (40mm)</Text></TouchableOpacity>
                <TouchableOpacity style={styles.smallBtn} onPress={() => setSimRain(250)}><Text style={styles.smallBtnText}>Flood (250mm)</Text></TouchableOpacity>
              </View>
              <View style={styles.simResult}>
                <Text style={styles.simText}>
                  {simRain < 80
                    ? "📉 Drought scenario: Rice suitability drops to 24%. Drought-hardy Chickpea / Mothbeans become #1."
                    : "📈 High rainfall scenario: Rice remains #1 with 92% suitability."}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* WEATHER TAB */}
        {activeTab === 'weather' && (
          <View style={styles.cardContainer}>
            <Text style={styles.sectionTitle}>{t.weather}</Text>
            <View style={styles.weatherCard}>
              <Text style={styles.weatherTemp}>29°C</Text>
              <Text style={styles.weatherCond}>Partly Cloudy • Humidity 74%</Text>
              <Text style={styles.weatherAlert}>
                ⚡ {lang === 'ta' ? 'அடுத்த 48 மணி நேரத்தில் மழை வாய்ப்பு குறைவு; பாசனம் செய்யவும்.' : 'Low rain expected in next 48h. Schedule regular irrigation.'}
              </Text>
            </View>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    backgroundColor: '#166534',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  brandTitle: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
  brandSub: { fontSize: 10, color: '#DCFCE7', marginTop: 2 },
  langPill: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20
  },
  langText: { color: '#166534', fontWeight: '700', fontSize: 12 },
  navBar: { backgroundColor: '#FFFFFF', maxHeight: 50, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  navContent: { paddingHorizontal: 12, alignItems: 'center' },
  navBtn: { paddingHorizontal: 12, paddingVertical: 8, marginHorizontal: 4, borderRadius: 8 },
  navBtnActive: { backgroundColor: '#166534' },
  navBtnText: { fontSize: 12, fontWeight: '600', color: '#64748B' },
  navBtnTextActive: { color: '#FFFFFF' },
  content: { flex: 1, padding: 16 },
  cardContainer: { gap: 16, paddingBottom: 40 },
  heroCard: {
    backgroundColor: '#166534',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  heroTag: { color: '#EAB308', fontSize: 12, fontWeight: '700' },
  heroTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginVertical: 6 },
  heroDesc: { color: '#DCFCE7', fontSize: 12, lineHeight: 18 },
  primaryBtn: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 14,
    alignItems: 'center'
  },
  primaryBtnText: { color: '#166534', fontWeight: '800', fontSize: 13 },
  metricRow: { flexDirection: 'row', gap: 12 },
  metricCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  metricLabel: { fontSize: 11, color: '#64748B', fontWeight: '600' },
  metricVal: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginVertical: 4 },
  metricSub: { fontSize: 11, fontWeight: '700', color: '#166534' },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  sectionSub: { fontSize: 12, color: '#64748B', marginTop: -8, marginBottom: 8 },
  formCard: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 20, borderWidth: 1, borderColor: '#E2E8F0', gap: 10 },
  inputLabel: { fontSize: 12, fontWeight: '600', color: '#334155' },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 10, fontSize: 13, backgroundColor: '#FFFFFF' },
  submitBtn: { backgroundColor: '#166534', paddingVertical: 12, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  submitBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  highlightCard: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 20, borderWidth: 1, borderColor: '#86EFAC' },
  badge: { alignSelf: 'flex-start', backgroundColor: '#DCFCE7', color: '#166534', fontWeight: '800', fontSize: 11, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  cropTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginTop: 8 },
  cropDesc: { fontSize: 12, color: '#475569', marginVertical: 6, lineHeight: 18 },
  cropDetail: { fontSize: 12, color: '#166534', fontWeight: '600', marginTop: 2 },
  secondaryBtn: { backgroundColor: '#166534', paddingVertical: 10, borderRadius: 12, alignItems: 'center', marginTop: 14 },
  secondaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
  doseCard: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 20, borderWidth: 1, borderColor: '#E2E8F0', gap: 8 },
  doseHeader: { fontSize: 13, fontWeight: '700', color: '#0F172A', marginBottom: 4 },
  doseRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  doseName: { fontSize: 12, fontWeight: '600', color: '#334155' },
  doseAmount: { fontSize: 12, fontWeight: '700', color: '#166534' },
  infoCard: { backgroundColor: '#DCFCE7', padding: 16, borderRadius: 16 },
  infoTitle: { fontSize: 13, fontWeight: '700', color: '#166534', marginBottom: 6 },
  infoText: { fontSize: 11, color: '#14532D', lineHeight: 18 },
  soilCard: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 20, alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  scoreNumber: { fontSize: 44, fontWeight: '900', color: '#166534' },
  scoreBadge: { backgroundColor: '#DCFCE7', color: '#166534', fontWeight: '800', fontSize: 12, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginVertical: 6 },
  scoreDesc: { fontSize: 12, color: '#475569', textAlign: 'center', lineHeight: 18 },
  quickBtns: { flexDirection: 'row', gap: 8, marginVertical: 8 },
  smallBtn: { backgroundColor: '#F1F5F9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  smallBtnText: { fontSize: 11, fontWeight: '600', color: '#334155' },
  simResult: { backgroundColor: '#FEF3C7', padding: 12, borderRadius: 12, marginTop: 8 },
  simText: { fontSize: 11, color: '#92400E', lineHeight: 16, fontWeight: '500' },
  weatherCard: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 20, borderWidth: 1, borderColor: '#E2E8F0', alignItems: 'center' },
  weatherTemp: { fontSize: 40, fontWeight: '900', color: '#0F172A' },
  weatherCond: { fontSize: 12, color: '#64748B', marginVertical: 4 },
  weatherAlert: { backgroundColor: '#EFF6FF', color: '#1E40AF', padding: 10, borderRadius: 10, fontSize: 11, marginTop: 10, lineHeight: 16 }
});
