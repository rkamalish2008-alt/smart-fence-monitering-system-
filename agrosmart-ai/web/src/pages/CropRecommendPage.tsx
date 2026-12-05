import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Wheat,
  AlertTriangle,
  CheckCircle2,
  Thermometer,
  CloudRain,
  Sprout,
  ArrowRight,
  TrendingUp,
  Layers,
  BarChart2,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';

interface CropRecommendPageProps {
  cropData: any;
  onSelectCropForFertilizer: (crop: any) => void;
  onModifyInputs: () => void;
}

export const CropRecommendPage: React.FC<CropRecommendPageProps> = ({
  cropData,
  onSelectCropForFertilizer,
  onModifyInputs
}) => {
  const { language, t } = useLanguage();
  const [selectedCropIndex, setSelectedCropIndex] = useState(0);

  const recommendations = cropData?.recommendations || [];
  const isProvisional = cropData?.is_provisional || false;
  const provisionalReasons = cropData?.provisional_reasons || [];

  // Chart data
  const chartData = recommendations.map((c: any) => ({
    name: language === 'ta' ? c.tamil_name : c.crop_name,
    confidence: c.confidence_percentage,
    cropId: c.crop_id
  }));

  const activeCrop = recommendations[selectedCropIndex] || recommendations[0];

  const barColors = ['#166534', '#22C55E', '#86EFAC', '#A7F3D0', '#E2E8F0'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2 text-[#166534] text-xs font-bold uppercase tracking-wider mb-1">
            <Wheat className="w-4 h-4 text-[#EAB308]" />
            <span>{language === 'ta' ? 'படி 2 / AI பயிர் பரிந்துரை' : 'Step 2 / AI Crop Advisory'}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.crop.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {t.crop.subtitle}
          </p>
        </div>

        <button
          onClick={onModifyInputs}
          className="self-start md:self-auto px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          ← {language === 'ta' ? 'அளவுருக்களை மாற்றுக' : 'Adjust Field Inputs'}
        </button>
      </div>

      {/* Provisional Recommendation Notice */}
      {isProvisional && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start space-x-3.5 shadow-xs animate-in fade-in">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-amber-950">
            <h4 className="font-bold text-amber-900">{t.common.provisional}</h4>
            <p className="text-amber-800 leading-relaxed">{t.common.provisionalDesc}</p>
            {provisionalReasons.length > 0 && (
              <ul className="list-disc list-inside space-y-0.5 pt-1 text-[11px] text-amber-900/80 font-medium">
                {provisionalReasons.map((r: string, idx: number) => (
                  <li key={idx}>{r}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* 5 Recommended Crops Cards Slider / Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {recommendations.map((crop: any, idx: number) => {
          const isSelected = selectedCropIndex === idx;
          return (
            <div
              key={crop.crop_id}
              onClick={() => setSelectedCropIndex(idx)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-[#166534] bg-emerald-50/40 ring-2 ring-[#166534]/20 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-emerald-200 shadow-xs'
              }`}
            >
              <div>
                <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden mb-3 bg-slate-100">
                  <img
                    src={crop.image_url}
                    alt={crop.crop_name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-900/80 text-white text-[10px] font-bold backdrop-blur-xs">
                    #{crop.rank}
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#166534] text-white text-[10px] font-extrabold shadow-xs">
                    {crop.confidence_percentage}%
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 truncate">
                  {language === 'ta' ? crop.tamil_name : crop.crop_name}
                </h3>
                <p className="text-[11px] text-slate-500 truncate">
                  {language === 'ta' ? crop.tamil_category : crop.category}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 mt-3 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-emerald-800">
                  {crop.growing_season.split('/')[0]}
                </span>
                <span className={`font-bold ${isSelected ? 'text-[#166534]' : 'text-slate-400'}`}>
                  {isSelected ? '✓ Selected' : 'View'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Crop Deep-Dive Detail Spotlight */}
      {activeCrop && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Image and Key Metrics */}
          <div className="lg:col-span-5 relative bg-slate-900 text-white min-h-[320px] flex flex-col justify-end p-8">
            <img
              src={activeCrop.image_url}
              alt={activeCrop.crop_name}
              className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
            />
            
            <div className="relative z-10 space-y-4">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-[#EAB308] text-slate-950 text-xs font-black uppercase tracking-wider">
                  #{activeCrop.rank} {language === 'ta' ? 'முதன்மைத் தேர்வு' : 'Ranked Choice'}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold">
                  {activeCrop.confidence_percentage}% {t.common.accuracy}
                </span>
              </div>

              <div>
                <h2 className="text-3xl font-extrabold tracking-tight">
                  {language === 'ta' ? activeCrop.tamil_name : activeCrop.crop_name}
                </h2>
                <p className="text-xs text-emerald-200 mt-1">
                  {language === 'ta' ? activeCrop.tamil_category : activeCrop.category} • {language === 'ta' ? activeCrop.tamil_season : activeCrop.growing_season}
                </p>
              </div>

              <button
                onClick={() => onSelectCropForFertilizer(activeCrop)}
                className="w-full py-3.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-950/40 flex items-center justify-center space-x-2 transition-all"
              >
                <span>{t.crop.selectToFertilize}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Agronomic Breakdown */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            
            {/* Why Suitable Explanation */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#166534] flex items-center space-x-1.5">
                <Info className="w-4 h-4" />
                <span>{t.crop.whySuitable}</span>
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-[#DCFCE7]/20 border border-emerald-100 p-4 rounded-2xl">
                {language === 'ta' ? activeCrop.explanation_ta : activeCrop.explanation_en}
              </p>
            </div>

            {/* Environmental Requirements Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <p className="text-[11px] text-slate-500">{t.crop.tempReq}</p>
                <p className="text-xs font-bold text-slate-900">
                  {activeCrop.ideal_temp_range[0]}°C - {activeCrop.ideal_temp_range[1]}°C
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <p className="text-[11px] text-slate-500">{t.crop.rainReq}</p>
                <p className="text-xs font-bold text-slate-900">
                  {activeCrop.ideal_rainfall_range[0]} - {activeCrop.ideal_rainfall_range[1]} mm
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <p className="text-[11px] text-slate-500">{t.common.ph}</p>
                <p className="text-xs font-bold text-slate-900">
                  pH {activeCrop.ideal_ph_range[0]} - {activeCrop.ideal_ph_range[1]}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1 sm:col-span-3">
                <p className="text-[11px] text-slate-500">{t.crop.soilReq}</p>
                <p className="text-xs font-bold text-slate-900">
                  {activeCrop.soil_types.join(', ')}
                </p>
              </div>
            </div>

            {/* Cultivation Tips */}
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-1.5">
              <h5 className="text-xs font-bold text-amber-900 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>{t.crop.cultivationTips}</span>
              </h5>
              <p className="text-xs text-amber-950/80 leading-relaxed">
                {language === 'ta' ? activeCrop.tamil_considerations : activeCrop.cultivation_considerations}
              </p>
            </div>

          </div>

        </div>
      )}

      {/* Suitability Comparison Section: Bar Chart & Comparison Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recharts Bar Chart */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-[#166534]" />
              <span>{language === 'ta' ? 'பொருத்த அளவு ஒப்பீடு (%)' : 'Suitability Confidence (%)'}</span>
            </h4>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 10, right: 20, left: 20, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={90} />
                <Tooltip
                  formatter={(val: any) => [`${val}%`, 'Suitability']}
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="confidence" radius={[0, 8, 8, 0]}>
                  {chartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4 overflow-hidden">
          <h4 className="text-sm font-bold text-slate-900">
            {t.crop.comparisonTitle}
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">{t.common.rank}</th>
                  <th className="py-2.5 px-3">Crop</th>
                  <th className="py-2.5 px-3">{t.common.accuracy}</th>
                  <th className="py-2.5 px-3">{t.crop.tempReq}</th>
                  <th className="py-2.5 px-3">{t.crop.rainReq}</th>
                  <th className="py-2.5 px-3">{t.common.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recommendations.map((c: any) => (
                  <tr key={c.crop_id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-700">#{c.rank}</td>
                    <td className="py-3 px-3 font-semibold text-slate-900">
                      {language === 'ta' ? c.tamil_name : c.crop_name}
                    </td>
                    <td className="py-3 px-3">
                      <span className="font-extrabold text-[#166534] bg-[#DCFCE7] px-2 py-0.5 rounded-full">
                        {c.confidence_percentage}%
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600">
                      {c.ideal_temp_range[0]}-{c.ideal_temp_range[1]}°C
                    </td>
                    <td className="py-3 px-3 text-slate-600">
                      {c.ideal_rainfall_range[0]}-{c.ideal_rainfall_range[1]}mm
                    </td>
                    <td className="py-3 px-3">
                      <button
                        onClick={() => onSelectCropForFertilizer(c)}
                        className="text-xs font-bold text-[#166534] hover:underline"
                      >
                        Select →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
