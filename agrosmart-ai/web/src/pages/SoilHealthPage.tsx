import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Droplets,
  Sprout,
  ShieldAlert,
  ArrowRight,
  TrendingUp,
  Layers,
  ThermometerSun
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip
} from 'recharts';

interface SoilHealthPageProps {
  soilData: any;
  onModifyInputs: () => void;
  onProceedToCrop: () => void;
}

export const SoilHealthPage: React.FC<SoilHealthPageProps> = ({
  soilData,
  onModifyInputs,
  onProceedToCrop
}) => {
  const { language, t } = useLanguage();

  const overallIndex = soilData?.overall_index ?? 82.5;
  const healthGrade = language === 'ta'
    ? soilData?.health_grade_ta || 'நல்ல வளம்'
    : soilData?.health_grade || 'GOOD';

  const statuses = soilData?.parameter_statuses || {
    nitrogen: 'LOW',
    phosphorus: 'OPTIMUM',
    potassium: 'OPTIMUM',
    ph: 'NEUTRAL_OPTIMUM',
    organic_carbon: 'MEDIUM',
    moisture: 'OPTIMUM'
  };

  const scores = soilData?.parameter_scores || {
    nitrogen: 65,
    phosphorus: 95,
    potassium: 90,
    ph: 98,
    organic_carbon: 80,
    moisture: 90
  };

  const raw = soilData?.raw_values || {
    nitrogen: 90,
    phosphorus: 42,
    potassium: 43,
    ph: 6.5,
    organic_carbon: 0.65,
    moisture: 35.0,
    soil_type: 'Clay loam'
  };

  const recs = language === 'ta'
    ? soilData?.recommendations_ta || []
    : soilData?.recommendations_en || [];

  // Radar chart data comparing current scores to 100% benchmark
  const radarData = [
    { subject: 'Nitrogen (N)', score: scores.nitrogen || 65, benchmark: 100 },
    { subject: 'Phosphorus (P)', score: scores.phosphorus || 95, benchmark: 100 },
    { subject: 'Potassium (K)', score: scores.potassium || 90, benchmark: 100 },
    { subject: 'Soil pH', score: scores.ph || 98, benchmark: 100 },
    { subject: 'Organic Carbon', score: scores.organic_carbon || 80, benchmark: 100 },
    { subject: 'Moisture', score: scores.moisture || 90, benchmark: 100 },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'LOW':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-800 border border-rose-200">DEFICIENT / LOW</span>;
      case 'OPTIMUM':
      case 'MEDIUM':
      case 'NEUTRAL_OPTIMUM':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800 border border-emerald-200">OPTIMUM / BALANCED</span>;
      case 'HIGH':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">HIGH / ABUNDANT</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-100 text-slate-800">{status}</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2 text-[#166534] text-xs font-bold uppercase tracking-wider mb-1">
            <Activity className="w-4 h-4 text-[#EAB308]" />
            <span>{language === 'ta' ? 'மண் வளம் மற்றும் சத்து நிலை' : 'Soil Fertility & Health Diagnostic'}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.soil.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {t.soil.subtitle}
          </p>
        </div>

        <div className="flex items-center space-x-3 self-start md:self-auto">
          <button
            onClick={onModifyInputs}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            ← {language === 'ta' ? 'அளவுரு திருத்தம்' : 'Edit Soil Values'}
          </button>
          <button
            onClick={onProceedToCrop}
            className="px-5 py-2 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-colors"
          >
            <span>{language === 'ta' ? 'பயிர் பரிந்துரை' : 'View Suitable Crops'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Soil Health Scorecard Banner */}
      <div className="bg-gradient-to-br from-[#166534] via-[#14532D] to-slate-950 text-white rounded-3xl p-8 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Circular Score representation */}
          <div className="md:col-span-4 text-center md:text-left flex flex-col items-center md:items-start space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#86EFAC]">
              {t.soil.healthIndex}
            </span>
            <div className="flex items-baseline space-x-2">
              <span className="text-6xl font-black text-white">{overallIndex}</span>
              <span className="text-xl text-emerald-300 font-bold">/ 100</span>
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-white/15 text-white font-bold text-xs backdrop-blur-xs border border-white/20">
              {healthGrade}
            </div>
            <p className="text-[11px] text-emerald-200/80 pt-1">
              Soil Type: {raw.soil_type}
            </p>
          </div>

          {/* Quick Metrics Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10">
              <p className="text-[11px] text-emerald-200">Nitrogen</p>
              <p className="text-lg font-black text-white">{raw.nitrogen} <span className="text-[10px] font-normal">kg/ha</span></p>
              <div className="mt-1">{getStatusBadge(statuses.nitrogen)}</div>
            </div>

            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10">
              <p className="text-[11px] text-emerald-200">Phosphorus</p>
              <p className="text-lg font-black text-white">{raw.phosphorus} <span className="text-[10px] font-normal">kg/ha</span></p>
              <div className="mt-1">{getStatusBadge(statuses.phosphorus)}</div>
            </div>

            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10">
              <p className="text-[11px] text-emerald-200">Potassium</p>
              <p className="text-lg font-black text-white">{raw.potassium} <span className="text-[10px] font-normal">kg/ha</span></p>
              <div className="mt-1">{getStatusBadge(statuses.potassium)}</div>
            </div>

            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10">
              <p className="text-[11px] text-emerald-200">Reaction</p>
              <p className="text-lg font-black text-white">pH {raw.ph}</p>
              <div className="mt-1">{getStatusBadge(statuses.ph)}</div>
            </div>
          </div>

        </div>
      </div>

      {/* Radar Chart & Nutrient Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Radar Chart */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Layers className="w-4 h-4 text-[#166534]" />
              <span>{language === 'ta' ? 'மண் வள விகித வரைபடம்' : 'Soil Fertility Radar (0 - 100)'}</span>
            </h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#64748B' }} />
                <PolarRadiusAxis domain={[0, 100]} stroke="#CBD5E1" tick={{ fontSize: 9 }} />
                <Radar name="Field Score" dataKey="score" stroke="#166534" fill="#22C55E" fillOpacity={0.4} />
                <Tooltip
                  formatter={(val: any) => [`${val} / 100`, 'Health Score']}
                  contentStyle={{ borderRadius: '12px', fontSize: '11px' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-slate-500 text-center">
            {language === 'ta' ? 'பசுமை பகுதி உங்கள் நிலத்தின் சமநிலையைக் காட்டுகிறது' : 'Green polygon demonstrates current field nutritional balance'}
          </p>
        </div>

        {/* Detailed Macronutrient Cards */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            {t.soil.macronutrients}
          </h3>

          <div className="space-y-3">
            {/* Nitrogen Row */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.common.nitrogen}</h4>
                  <span className="text-[11px] text-slate-500">Benchmark: 280 - 560 kg/ha</span>
                </div>
                {getStatusBadge(statuses.nitrogen)}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'ta'
                  ? 'பயிரின் தொடக்க வளர்ச்சி, பச்சை இலைகள் மற்றும் புரத உருவாக்கத்திற்கு தழைச்சத்து இன்றியமையாதது.'
                  : 'Vital for vegetative elongation, tillering vigor, and green chlorophyll photosynthesis.'}
              </p>
            </div>

            {/* Phosphorus Row */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.common.phosphorus}</h4>
                  <span className="text-[11px] text-slate-500">Benchmark: 10 - 25 kg/ha</span>
                </div>
                {getStatusBadge(statuses.phosphorus)}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'ta'
                  ? 'ஆழமான வேர் அமைப்பு, ஆரம்ப பூக்கும் திறன் மற்றும் வலுவான தானிய உருவாக்கத்திற்கு மணிச்சத்து உதவுகிறது.'
                  : 'Drives root proliferation, early flower bud induction, and energy ATP cellular transfer.'}
              </p>
            </div>

            {/* Potassium Row */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.common.potassium}</h4>
                  <span className="text-[11px] text-slate-500">Benchmark: 110 - 280 kg/ha</span>
                </div>
                {getStatusBadge(statuses.potassium)}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'ta'
                  ? 'பயிரின் வறட்சி தாங்கும் திறன், நோய் எதிர்ப்புச் சக்தி மற்றும் தானிய எடையை சாம்பல்சத்து தீர்மானிக்கிறது.'
                  : 'Regulates leaf stomata opening, lodging resistance, and test weight of harvested grain.'}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Soil Improvement Suggestions Box */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>{t.soil.suggestionsTitle}</span>
          </h3>
          <span className="text-[11px] text-slate-400">ICAR & TNAU Grounded</span>
        </div>

        {recs.length > 0 ? (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {recs.map((rec: string, idx: number) => (
              <li
                key={idx}
                className="p-4 rounded-2xl bg-[#DCFCE7]/20 border border-emerald-100 text-xs text-emerald-950 font-medium leading-relaxed flex items-start space-x-2"
              >
                <Sprout className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-500">
            {language === 'ta' ? 'உங்கள் மண் வளம் மிகச் சிறப்பாக உள்ளது.' : 'Your soil nutrient profile is well balanced. Maintain current organic recycling.'}
          </p>
        )}
      </div>

    </div>
  );
};
