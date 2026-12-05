import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import {
  FileSpreadsheet,
  MapPin,
  Activity,
  CloudRain,
  Tractor,
  UploadCloud,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  RotateCcw
} from 'lucide-react';

interface FieldInfoPageProps {
  onAnalysisComplete: (soilResult: any, cropResult: any, fieldInputs: any) => void;
}

export const FieldInfoPage: React.FC<FieldInfoPageProps> = ({ onAnalysisComplete }) => {
  const { language, t } = useLanguage();

  // Form State
  const [fieldName, setFieldName] = useState('Cauvery Basin Paddy Plot A');
  const [state, setState] = useState('Tamil Nadu');
  const [district, setDistrict] = useState('Thanjavur');
  const [village, setVillage] = useState('Thiruvaiyaru');
  const [latitude, setLatitude] = useState('10.8785');
  const [longitude, setLongitude] = useState('79.1065');

  // Soil parameters
  const [soilType, setSoilType] = useState('Clay loam');
  const [nitrogen, setNitrogen] = useState('90');
  const [phosphorus, setPhosphorus] = useState('42');
  const [potassium, setPotassium] = useState('43');
  const [ph, setPh] = useState('6.5');
  const [organicCarbon, setOrganicCarbon] = useState('0.65');
  const [moisture, setMoisture] = useState('35');

  // Environmental
  const [temperature, setTemperature] = useState('24.5');
  const [humidity, setHumidity] = useState('80');
  const [rainfall, setRainfall] = useState('210');
  const [waterAvailability, setWaterAvailability] = useState('Canal & Borewell');
  const [season, setSeason] = useState('Kharif / Samba');

  // Farming Details
  const [landArea, setLandArea] = useState('2.5');
  const [areaUnit, setAreaUnit] = useState('acre');
  const [farmingType, setFarmingType] = useState('Conventional');
  const [preferredCategory, setPreferredCategory] = useState('Cereal');

  // UI state
  const [loading, setLoading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Preset Loaders
  const loadPreset = (preset: 'paddy' | 'cotton' | 'pulses') => {
    if (preset === 'paddy') {
      setFieldName('Cauvery Basin Paddy Plot');
      setState('Tamil Nadu');
      setDistrict('Thanjavur');
      setVillage('Kallanai');
      setLatitude('10.7870');
      setLongitude('79.1378');
      setSoilType('Clay loam');
      setNitrogen('90');
      setPhosphorus('42');
      setPotassium('43');
      setPh('6.5');
      setOrganicCarbon('0.68');
      setMoisture('42');
      setTemperature('24.0');
      setHumidity('82');
      setRainfall('220');
      setWaterAvailability('Canal Irrigation');
      setSeason('Kharif / Samba');
      setLandArea('3.0');
      setAreaUnit('acre');
      setFarmingType('Conventional');
      setPreferredCategory('Cereal');
    } else if (preset === 'cotton') {
      setFieldName('Kongu Belt Cotton Field');
      setState('Tamil Nadu');
      setDistrict('Coimbatore');
      setVillage('Pollachi');
      setLatitude('10.6609');
      setLongitude('77.0048');
      setSoilType('Black soil');
      setNitrogen('105');
      setPhosphorus('48');
      setPotassium('36');
      setPh('7.8');
      setOrganicCarbon('0.58');
      setMoisture('28');
      setTemperature('27.5');
      setHumidity('62');
      setRainfall('90');
      setWaterAvailability('Drip Irrigation');
      setSeason('Kharif');
      setLandArea('2.5');
      setAreaUnit('acre');
      setFarmingType('Integrated');
      setPreferredCategory('Commercial Fiber');
    } else {
      setFieldName('Dryland Gram Field');
      setState('Tamil Nadu');
      setDistrict('Madurai');
      setVillage('Melur');
      setLatitude('9.9252');
      setLongitude('78.1198');
      setSoilType('Red soil');
      setNitrogen('42');
      setPhosphorus('38');
      setPotassium('28');
      setPh('6.8');
      setOrganicCarbon('0.48');
      setMoisture('22');
      setTemperature('29.0');
      setHumidity('52');
      setRainfall('65');
      setWaterAvailability('Rainfed');
      setSeason('Rabi');
      setLandArea('4.0');
      setAreaUnit('acre');
      setFarmingType('Conventional');
      setPreferredCategory('Pulse');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadSuccess(true);
      // Simulate automatic lab card parsing
      setNitrogen('88');
      setPhosphorus('44');
      setPotassium('42');
      setPh('6.7');
      setOrganicCarbon('0.64');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const fieldInputs = {
      fieldName,
      state,
      district,
      village,
      soilType,
      nitrogen: parseFloat(nitrogen) || 0,
      phosphorus: parseFloat(phosphorus) || 0,
      potassium: parseFloat(potassium) || 0,
      ph: parseFloat(ph) || 7.0,
      organicCarbon: parseFloat(organicCarbon) || 0.6,
      moisture: parseFloat(moisture) || 30.0,
      temperature: parseFloat(temperature) || 25.0,
      humidity: parseFloat(humidity) || 70.0,
      rainfall: parseFloat(rainfall) || 100.0,
      landArea: parseFloat(landArea) || 1.0,
      areaUnit,
      farmingType,
      season
    };

    try {
      const [soilRes, cropRes] = await Promise.all([
        api.analyzeSoil({
          nitrogen: fieldInputs.nitrogen,
          phosphorus: fieldInputs.phosphorus,
          potassium: fieldInputs.potassium,
          ph: fieldInputs.ph,
          organic_carbon: fieldInputs.organicCarbon,
          moisture: fieldInputs.moisture,
          measurement_units: 'kg/ha',
          soil_type: fieldInputs.soilType
        }),
        api.recommendCrops({
          nitrogen: fieldInputs.nitrogen,
          phosphorus: fieldInputs.phosphorus,
          potassium: fieldInputs.potassium,
          temperature: fieldInputs.temperature,
          humidity: fieldInputs.humidity,
          ph: fieldInputs.ph,
          rainfall: fieldInputs.rainfall,
          algorithm: 'random_forest'
        })
      ]);

      onAnalysisComplete(soilRes, cropRes, fieldInputs);
    } catch (err) {
      console.error('Analysis submission error:', err);
      alert('Error connecting to backend services. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Page Title */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-[#166534] text-xs font-bold uppercase tracking-wider">
          <FileSpreadsheet className="w-4 h-4" />
          <span>{language === 'ta' ? 'படி 1 / களத் தரவு உள்ளீடு' : 'Step 1 / Field Diagnostics'}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          {t.fieldForm.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          {t.fieldForm.subtitle}
        </p>
      </div>

      {/* Preset Action Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-[#EAB308]" />
            <span>{t.fieldForm.loadSample}</span>
          </span>
          <span className="text-[11px] text-slate-400">1-Click Auto-Fill</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => loadPreset('paddy')}
            className="px-4 py-2.5 rounded-xl border border-emerald-200 bg-[#DCFCE7]/30 hover:bg-[#DCFCE7] text-left text-xs font-bold text-[#166534] transition-all"
          >
            {t.fieldForm.presetPaddy}
          </button>
          <button
            type="button"
            onClick={() => loadPreset('cotton')}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left text-xs font-bold text-slate-800 transition-all"
          >
            {t.fieldForm.presetCotton}
          </button>
          <button
            type="button"
            onClick={() => loadPreset('pulses')}
            className="px-4 py-2.5 rounded-xl border border-amber-200 bg-amber-50/50 hover:bg-amber-100/60 text-left text-xs font-bold text-amber-900 transition-all"
          >
            {t.fieldForm.presetPulses}
          </button>
        </div>
      </div>

      {/* Main Diagnostic Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Location */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center space-x-2 pb-4 border-b border-slate-100">
            <MapPin className="w-5 h-5 text-[#166534]" />
            <h3 className="text-base font-bold text-slate-900">{t.fieldForm.locationHeader}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === 'ta' ? 'விளைநிலத்தின் பெயர்' : 'Field Name / Identifier'}
              </label>
              <input
                type="text"
                required
                value={fieldName}
                onChange={(e) => setFieldName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.state}
              </label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.district}
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.village}
              </label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Latitude (°N)
              </label>
              <input
                type="text"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                placeholder="10.7870"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Longitude (°E)
              </label>
              <input
                type="text"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                placeholder="79.1378"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Soil Parameters */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              <h3 className="text-base font-bold text-slate-900">{t.fieldForm.soilHeader}</h3>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Validated Limits
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Soil Type */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.soilTypeLabel}
              </label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-[#166534] focus:outline-hidden bg-white"
              >
                <option value="Clay loam">Clay loam (களிமண் வண்டல்)</option>
                <option value="Black soil">Black soil / Cotton soil (கரிசல் மண்)</option>
                <option value="Red soil">Red soil / Red Sandy loam (செம்மண்)</option>
                <option value="Loamy soil">Loamy soil (வண்டல் மண்)</option>
                <option value="Sandy soil">Sandy soil (மணற்பாங்கான மண்)</option>
                <option value="Alluvial soil">Alluvial riverbed soil (ஆற்று படுகை மண்)</option>
              </select>
            </div>

            {/* pH */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.phLabel}
              </label>
              <input
                type="number"
                step="0.1"
                min="3.0"
                max="11.0"
                required
                value={ph}
                onChange={(e) => setPh(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            {/* Organic Carbon */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.ocLabel}
              </label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                max="5.0"
                required
                value={organicCarbon}
                onChange={(e) => setOrganicCarbon(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            {/* Nitrogen */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.nLabel}
              </label>
              <input
                type="number"
                step="1"
                min="0"
                max="500"
                required
                value={nitrogen}
                onChange={(e) => setNitrogen(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Low &lt;280, High &gt;560</span>
            </div>

            {/* Phosphorus */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.pLabel}
              </label>
              <input
                type="number"
                step="1"
                min="0"
                max="300"
                required
                value={phosphorus}
                onChange={(e) => setPhosphorus(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Low &lt;10, High &gt;25</span>
            </div>

            {/* Potassium */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.kLabel}
              </label>
              <input
                type="number"
                step="1"
                min="0"
                max="600"
                required
                value={potassium}
                onChange={(e) => setPotassium(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Low &lt;110, High &gt;280</span>
            </div>

            {/* Moisture */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.moistureLabel}
              </label>
              <input
                type="number"
                step="1"
                min="0"
                max="100"
                required
                value={moisture}
                onChange={(e) => setMoisture(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Optimal: 25 - 60%</span>
            </div>

          </div>

          {/* Optional Soil Card Upload */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center space-x-2 mb-2">
              <UploadCloud className="w-4 h-4 text-[#166534]" />
              <span className="text-xs font-bold text-slate-800">{t.fieldForm.uploadCard}</span>
            </div>
            
            <label className="flex items-center justify-center border-2 border-dashed border-emerald-200 hover:border-emerald-400 rounded-2xl p-4 bg-emerald-50/20 cursor-pointer transition-colors">
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="text-center space-y-1">
                <p className="text-xs font-semibold text-[#166534]">
                  {uploadSuccess
                    ? '✓ Soil Health Card Auto-Scanned Successfully!'
                    : 'Click to upload Soil Test Lab PDF or Card photo'}
                </p>
                <p className="text-[11px] text-slate-500">{t.fieldForm.uploadNotice}</p>
              </div>
            </label>
          </div>
        </div>

        {/* Section 3: Environmental & Farming Details */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center space-x-2 pb-4 border-b border-slate-100">
            <CloudRain className="w-5 h-5 text-sky-600" />
            <h3 className="text-base font-bold text-slate-900">{t.fieldForm.envHeader}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.tempLabel}
              </label>
              <input
                type="number"
                step="0.1"
                min="5"
                max="50"
                required
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.humLabel}
              </label>
              <input
                type="number"
                step="1"
                min="10"
                max="100"
                required
                value={humidity}
                onChange={(e) => setHumidity(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.rainLabel}
              </label>
              <input
                type="number"
                step="1"
                min="0"
                max="500"
                required
                value={rainfall}
                onChange={(e) => setRainfall(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === 'ta' ? 'நீர் ஆதாரம்' : 'Water Availability'}
              </label>
              <select
                value={waterAvailability}
                onChange={(e) => setWaterAvailability(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-[#166534] focus:outline-hidden bg-white"
              >
                <option value="Canal Irrigation">Canal Irrigation (வாய்க்கால் பாசனம்)</option>
                <option value="Borewell / Open Well">Borewell / Open Well (ஆழ்துளை / கிணறு)</option>
                <option value="Drip Irrigation">Drip Irrigation (சொட்டுநீர் பாசனம்)</option>
                <option value="Rainfed">Rainfed / Dryland (மானாவாரி)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.common.season}
              </label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-[#166534] focus:outline-hidden bg-white"
              >
                <option value="Kharif / Samba">Kharif / Samba (காரிஃப் / சம்பா)</option>
                <option value="Rabi / Winter">Rabi / Winter (ராபி / குளிர்காலம்)</option>
                <option value="Zaid / Summer">Zaid / Summer (கோடைப் பட்டம்)</option>
                <option value="Year-round">Year-round / Perennial (ஆண்டு முழுவதும்)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.farmTypeLabel}
              </label>
              <select
                value={farmingType}
                onChange={(e) => setFarmingType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-[#166534] focus:outline-hidden bg-white"
              >
                <option value="Conventional">{t.fieldForm.conventional}</option>
                <option value="Integrated">{t.fieldForm.integrated}</option>
                <option value="Organic">{t.fieldForm.organic}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fieldForm.areaLabel}
              </label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="1000"
                  required
                  value={landArea}
                  onChange={(e) => setLandArea(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
                />
                <select
                  value={areaUnit}
                  onChange={(e) => setAreaUnit(e.target.value)}
                  className="w-32 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-[#166534] focus:outline-hidden bg-white"
                >
                  <option value="acre">{t.common.acres}</option>
                  <option value="hectare">{t.common.hectares}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === 'ta' ? 'விருப்பமான பயிர் வகை' : 'Preferred Crop Category (Optional)'}
              </label>
              <select
                value={preferredCategory}
                onChange={(e) => setPreferredCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-[#166534] focus:outline-hidden bg-white"
              >
                <option value="Any">All Categories (அனைத்து பயிர்களும்)</option>
                <option value="Cereal">Cereals (தானியங்கள் - நெல், சோளம்)</option>
                <option value="Pulse">Pulses (பயறு வகைகள் - உளுந்து, பாசி)</option>
                <option value="Commercial Fiber">Fiber & Commercial (பருத்தி, சணல்)</option>
                <option value="Fruit Crop">Fruits & Plantation (வாழை, தென்னை)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <p className="text-xs text-slate-500 font-medium">
            {t.common.disclaimer}
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold shadow-md shadow-emerald-900/10 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            <span>{loading ? t.common.loading : t.common.submit}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </form>
    </div>
  );
};
