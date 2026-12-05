import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import {
  FlaskConical,
  Sprout,
  ShieldAlert,
  Leaf,
  Bug,
  Calendar,
  AlertTriangle,
  ArrowRight,
  Package,
  CheckCircle2,
  Scale,
  Sparkles
} from 'lucide-react';

interface FertilizerRecommendPageProps {
  selectedCrop: any;
  fieldInputs: any;
  onModifyInputs: () => void;
  onSaveReport?: (fertilizerData: any) => void;
}

export const FertilizerRecommendPage: React.FC<FertilizerRecommendPageProps> = ({
  selectedCrop,
  fieldInputs,
  onModifyInputs,
  onSaveReport
}) => {
  const { language, t } = useLanguage();
  const [fertilizerResult, setFertilizerResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [landArea, setLandArea] = useState(fieldInputs?.landArea || 2.0);
  const [areaUnit, setAreaUnit] = useState(fieldInputs?.areaUnit || 'acre');

  const cropName = selectedCrop?.crop_id || selectedCrop?.crop_name || 'rice';

  useEffect(() => {
    async function fetchFertilizerGuidance() {
      setLoading(true);
      try {
        const res = await api.recommendFertilizers({
          crop_name: cropName,
          nitrogen: fieldInputs?.nitrogen || 90,
          phosphorus: fieldInputs?.phosphorus || 42,
          potassium: fieldInputs?.potassium || 43,
          ph: fieldInputs?.ph || 6.5,
          organic_carbon: fieldInputs?.organicCarbon || 0.65,
          moisture: fieldInputs?.moisture || 35.0,
          land_area: parseFloat(landArea) || 1.0,
          area_unit: areaUnit,
          growth_stage: 'all_stages',
          soil_type: fieldInputs?.soilType || 'Clay loam',
          farming_type: fieldInputs?.farmingType || 'Integrated'
        });
        setFertilizerResult(res);
      } catch (err) {
        console.error('Fertilizer fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFertilizerGuidance();
  }, [cropName, landArea, areaUnit, fieldInputs]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] text-[#166534] mx-auto flex items-center justify-center animate-spin">
            <FlaskConical className="w-6 h-6" />
          </div>
          <p className="text-xs font-semibold text-slate-600">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  const chem = fertilizerResult?.chemical_fertilizers_summary || {};
  const targets = fertilizerResult?.total_nutrient_requirement || {};
  const stages = fertilizerResult?.growth_stages_schedule || [];
  const organics = fertilizerResult?.organic_alternatives || [];
  const bios = fertilizerResult?.biofertilizers || [];
  const amendments = fertilizerResult?.special_amendments || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2 text-[#166534] text-xs font-bold uppercase tracking-wider mb-1">
            <FlaskConical className="w-4 h-4 text-[#EAB308]" />
            <span>{language === 'ta' ? 'படி 3 / அறிவியல் உர மேலாண்மை' : 'Step 3 / Scientific Fertilizer Schedule'}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.fertilizer.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {t.fertilizer.subtitle}
          </p>
        </div>

        {/* Selected Crop Pill */}
        <div className="flex items-center space-x-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs self-start md:self-auto">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100">
            <img
              src={selectedCrop?.image_url || 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=200'}
              alt={cropName}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-extrabold text-slate-900 block">
              {language === 'ta' ? selectedCrop?.tamil_name || fertilizerResult?.tamil_crop_name : fertilizerResult?.crop_name}
            </span>
            <span className="text-[11px] text-slate-500">
              {landArea} {areaUnit} ({fieldInputs?.soilType || 'Clay loam'})
            </span>
          </div>
        </div>
      </div>

      {/* Target Nutrient Requirement Summary Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-[#166534] to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#86EFAC]">
              {language === 'ta' ? 'தேவையான நிகர சத்துக்கள்' : 'Nutrient Deficit Target'}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold">
              {t.fertilizer.targetNutrients} ({landArea} {areaUnit})
            </h3>
            <p className="text-xs text-emerald-200/90 max-w-xl">
              {language === 'ta'
                ? 'உங்கள் மண் பரிசோதனை நிலவரம் மற்றும் பயிரின் தேவையின் அடிப்படையில் கணக்கிடப்பட்ட சரியான சத்து அளவு.'
                : 'Balanced against current soil test availability and ICAR crop uptake indices.'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15">
              <span className="text-[11px] text-emerald-200 block">Nitrogen (N)</span>
              <span className="text-2xl font-black text-white">{targets.nitrogen_kg} <span className="text-xs font-normal">kg</span></span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15">
              <span className="text-[11px] text-emerald-200 block">Phosphorus (P)</span>
              <span className="text-2xl font-black text-white">{targets.phosphorus_kg} <span className="text-xs font-normal">kg</span></span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15">
              <span className="text-[11px] text-emerald-200 block">Potassium (K)</span>
              <span className="text-2xl font-black text-white">{targets.potassium_kg} <span className="text-xs font-normal">kg</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Chemical Fertilizer Dosage Cards (Urea, DAP, MOP) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Scale className="w-5 h-5 text-[#166534]" />
            <span>{t.fertilizer.chemicalTitle}</span>
          </h3>
          <span className="text-xs text-slate-500 font-medium">{t.fertilizer.bagNote}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Urea Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-[#166534] border border-emerald-200">
                  46% Nitrogen
                </span>
                <Package className="w-5 h-5 text-emerald-600" />
              </div>
              <h4 className="text-lg font-extrabold text-slate-900">
                {language === 'ta' ? 'யூரியா (Urea)' : 'Urea'}
              </h4>
              <p className="text-xs text-slate-500">
                {t.fertilizer.ureaDesc}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6 flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-black text-slate-900">{chem.urea_kg}</span>
                <span className="text-xs font-medium text-slate-500 ml-1">kg</span>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-lg bg-slate-100 text-slate-700">
                ~{chem.urea_bags} {language === 'ta' ? 'மூட்டை' : 'bags'}
              </span>
            </div>
          </div>

          {/* DAP Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  18% N : 46% P2O5
                </span>
                <Package className="w-5 h-5 text-amber-600" />
              </div>
              <h4 className="text-lg font-extrabold text-slate-900">
                {language === 'ta' ? 'டி.ஏ.பி (DAP)' : 'Di-Ammonium Phosphate (DAP)'}
              </h4>
              <p className="text-xs text-slate-500">
                {t.fertilizer.dapDesc}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6 flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-black text-slate-900">{chem.dap_kg}</span>
                <span className="text-xs font-medium text-slate-500 ml-1">kg</span>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-lg bg-slate-100 text-slate-700">
                ~{chem.dap_bags} {language === 'ta' ? 'மூட்டை' : 'bags'}
              </span>
            </div>
          </div>

          {/* MOP Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200">
                  60% Potash (K2O)
                </span>
                <Package className="w-5 h-5 text-rose-600" />
              </div>
              <h4 className="text-lg font-extrabold text-slate-900">
                {language === 'ta' ? 'பொட்டாஷ் (MOP)' : 'Muriate of Potash (MOP)'}
              </h4>
              <p className="text-xs text-slate-500">
                {t.fertilizer.mopDesc}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 mt-6 flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-black text-slate-900">{chem.mop_kg}</span>
                <span className="text-xs font-medium text-slate-500 ml-1">kg</span>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-lg bg-slate-100 text-slate-700">
                ~{chem.mop_bags} {language === 'ta' ? 'மூட்டை' : 'bags'}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Growth Stage Schedule Breakdown */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
        <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-[#166534]" />
          <span>{t.fertilizer.scheduleTitle}</span>
        </h3>

        <div className="space-y-4">
          {stages.map((stage: any, sIdx: number) => (
            <div
              key={sIdx}
              className="p-5 rounded-2xl border border-slate-200/70 bg-slate-50/60 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-[#166534] text-white text-xs font-bold flex items-center justify-center">
                    {sIdx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">
                    {language === 'ta' ? stage.tamil_stage_name : stage.stage_name}
                  </h4>
                </div>
                <span className="text-xs font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  {language === 'ta' ? stage.tamil_timing : stage.timing}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {stage.fertilizers.map((f: any, fIdx: number) => (
                  <div key={fIdx} className="bg-white p-4 rounded-xl border border-slate-100 space-y-1.5 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">
                        {language === 'ta' ? f.tamil_name : f.name}
                      </span>
                      <span className="text-xs font-extrabold text-[#166534] bg-[#DCFCE7] px-2 py-0.5 rounded-md">
                        {language === 'ta' ? f.tamil_quantity : f.quantity}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {language === 'ta' ? f.tamil_reason : f.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Organic Alternatives & Biofertilizers (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Organic Alternatives */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center space-x-2">
            <Leaf className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">{t.fertilizer.organicTitle}</h3>
          </div>

          <div className="space-y-3.5">
            {organics.map((org: any, idx: number) => (
              <div key={idx} className="p-4 rounded-2xl border border-emerald-100 bg-[#DCFCE7]/20 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-emerald-950">
                    {language === 'ta' ? org.tamil_name : org.name}
                  </h4>
                  <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-emerald-200/80 text-emerald-900">
                    {language === 'ta' ? org.scaled_quantity_ta : org.scaled_quantity}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  {language === 'ta' ? org.tamil_composition : org.composition}
                </p>
                <p className="text-[11px] text-emerald-900/80 font-medium">
                  {language === 'ta' ? org.tamil_benefits : org.benefits}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Biofertilizers */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center space-x-2">
            <Bug className="w-5 h-5 text-amber-600" />
            <h3 className="text-base font-bold text-slate-900">{t.fertilizer.biofertilizerTitle}</h3>
          </div>

          <div className="space-y-3.5">
            {bios.map((b: any, idx: number) => (
              <div key={idx} className="p-4 rounded-2xl border border-amber-100 bg-amber-50/40 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-amber-950">
                    {language === 'ta' ? b.tamil_name : b.name}
                  </h4>
                  <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-amber-200 text-amber-950">
                    {language === 'ta' ? b.scaled_quantity_ta : b.scaled_quantity}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  {language === 'ta' ? b.tamil_target_nutrient : b.target_nutrient}
                </p>
                <p className="text-[11px] text-amber-950/80 font-medium">
                  {language === 'ta' ? b.tamil_stage : b.application_stage}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Special Soil Reaction (pH) Amendments if present */}
      {amendments.length > 0 && (
        <div className="bg-amber-50/80 border border-amber-200 p-6 rounded-3xl space-y-3">
          <h4 className="text-sm font-bold text-amber-900 flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>{t.fertilizer.amendmentsTitle}</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {amendments.map((am: any, idx: number) => (
              <div key={idx} className="p-4 rounded-xl bg-white border border-amber-200/80 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">{language === 'ta' ? am.tamil_name : am.name}</span>
                  <span className="text-xs font-black text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                    {language === 'ta' ? am.tamil_quantity : am.quantity}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">{language === 'ta' ? am.tamil_reason : am.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Safety & Agronomic Precautions */}
      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-3">
        <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center space-x-2">
          <ShieldAlert className="w-4 h-4 text-emerald-700" />
          <span>{t.fertilizer.precautionsTitle}</span>
        </h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
          {(language === 'ta' ? fertilizerResult?.general_precautions_ta : fertilizerResult?.general_precautions_en)?.map(
            (p: string, idx: number) => (
              <li key={idx} className="flex items-start space-x-2 bg-white p-3 rounded-xl border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            )
          )}
        </ul>
      </div>

    </div>
  );
};
