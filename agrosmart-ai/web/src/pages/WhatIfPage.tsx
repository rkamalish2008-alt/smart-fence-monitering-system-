import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import {
  Sliders,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Minus,
  CheckCircle2,
  Info
} from 'lucide-react';

interface WhatIfPageProps {
  baselineInputs: any;
}

export const WhatIfPage: React.FC<WhatIfPageProps> = ({ baselineInputs }) => {
  const { language, t } = useLanguage();

  const initialBaseline = {
    N: baselineInputs?.nitrogen ?? 90,
    P: baselineInputs?.phosphorus ?? 42,
    K: baselineInputs?.potassium ?? 43,
    ph: baselineInputs?.ph ?? 6.5,
    rainfall: baselineInputs?.rainfall ?? 200,
    temperature: baselineInputs?.temperature ?? 24.5,
    humidity: baselineInputs?.humidity ?? 80
  };

  const [simN, setSimN] = useState<number>(initialBaseline.N);
  const [simP, setSimP] = useState<number>(initialBaseline.P);
  const [simK, setSimK] = useState<number>(initialBaseline.K);
  const [simPh, setSimPh] = useState<number>(initialBaseline.ph);
  const [simRain, setSimRain] = useState<number>(initialBaseline.rainfall);
  const [simTemp, setSimTemp] = useState<number>(initialBaseline.temperature);
  const [simHum, setSimHum] = useState<number>(initialBaseline.humidity);

  const [simResult, setSimResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await api.runSimulation({
        baseline_inputs: initialBaseline,
        simulated_inputs: {
          N: simN,
          P: simP,
          K: simK,
          ph: simPh,
          rainfall: simRain,
          temperature: simTemp,
          humidity: simHum
        }
      });
      setSimResult(res);
    } catch (err) {
      console.error('Simulation error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSimulate();
  }, [simN, simP, simK, simPh, simRain, simTemp, simHum]);

  const handleReset = () => {
    setSimN(initialBaseline.N);
    setSimP(initialBaseline.P);
    setSimK(initialBaseline.K);
    setSimPh(initialBaseline.ph);
    setSimRain(initialBaseline.rainfall);
    setSimTemp(initialBaseline.temperature);
    setSimHum(initialBaseline.humidity);
  };

  // Quick Scenario Buttons
  const applyDrought = () => {
    setSimRain(45);
    setSimTemp(34);
    setSimHum(40);
  };

  const applyExcessRain = () => {
    setSimRain(280);
    setSimHum(90);
    setSimTemp(22);
  };

  const applyHighSalinity = () => {
    setSimPh(8.6);
  };

  const comparisons = simResult?.comparison || [];
  const deltas = simResult?.deltas || {};
  const insights = language === 'ta' ? simResult?.insights_ta || [] : simResult?.insights_en || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2 text-[#166534] text-xs font-bold uppercase tracking-wider mb-1">
            <Sliders className="w-4 h-4 text-[#EAB308]" />
            <span>{language === 'ta' ? 'படி 4 / மாற்று சூழல் மாதிரி' : 'Step 4 / What-If Scenario Modeling'}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.whatIf.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {t.whatIf.subtitle}
          </p>
        </div>

        <button
          onClick={handleReset}
          className="self-start md:self-auto px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center space-x-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{t.common.reset}</span>
        </button>
      </div>

      {/* Prominent Simulation Disclaimer Alert */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start space-x-3 shadow-xs">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950 space-y-0.5">
          <span className="font-bold text-amber-900">
            {language === 'ta' ? 'மாதிரி திட்ட அறிவிப்பு (Simulation Disclaimer)' : 'Simulation Projection Notice'}
          </span>
          <p className="text-amber-800 leading-relaxed">
            {language === 'ta' ? simResult?.disclaimer_ta : simResult?.disclaimer_en}
          </p>
        </div>
      </div>

      {/* Quick Scenario Preset Triggers */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
        <span className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
          <Sparkles className="w-4 h-4 text-[#EAB308]" />
          <span>{language === 'ta' ? 'உடனடி காலநிலை மாற்ற காட்சிகள்' : 'Quick Stress Scenarios'}</span>
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            onClick={applyDrought}
            className="p-3 rounded-xl border border-rose-200 bg-rose-50/40 hover:bg-rose-100/50 text-left text-xs font-bold text-rose-900 transition-colors"
          >
            ☀️ {language === 'ta' ? 'கடும் வறட்சி (மழை 45 மி.மீ, 34°C)' : 'Severe Drought (Rain: 45mm, Temp: 34°C)'}
          </button>
          <button
            onClick={applyExcessRain}
            className="p-3 rounded-xl border border-sky-200 bg-sky-50/40 hover:bg-sky-100/50 text-left text-xs font-bold text-sky-900 transition-colors"
          >
            🌧️ {language === 'ta' ? 'கனமழை வெள்ளம் (மழை 280 மி.மீ, 90%)' : 'Heavy Rainfall / Flood (Rain: 280mm, 90% RH)'}
          </button>
          <button
            onClick={applyHighSalinity}
            className="p-3 rounded-xl border border-amber-200 bg-amber-50/40 hover:bg-amber-100/50 text-left text-xs font-bold text-amber-900 transition-colors"
          >
            🧂 {language === 'ta' ? 'கார மண் மாற்றம் (pH 8.6 காரத்தன்மை)' : 'Alkaline Stress Shift (pH 8.6 Sodic)'}
          </button>
        </div>
      </div>

      {/* Two Column Layout: Interactive Sliders vs Comparison Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Sliders */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center justify-between">
            <span>{t.whatIf.slidersTitle}</span>
            <span className="text-xs text-emerald-700 bg-[#DCFCE7] px-2 py-0.5 rounded-full font-bold">
              Live Calc
            </span>
          </h3>

          {/* Rainfall Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{t.common.rainfall}</span>
              <span className="text-[#166534] font-black">{simRain} mm <span className="text-[10px] text-slate-400">({deltas.rainfall > 0 ? `+${deltas.rainfall}` : deltas.rainfall} mm)</span></span>
            </div>
            <input
              type="range"
              min="20"
              max="400"
              step="5"
              value={simRain}
              onChange={(e) => setSimRain(parseFloat(e.target.value))}
              className="w-full accent-[#166534] h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Soil pH Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{t.common.ph}</span>
              <span className="text-[#166534] font-black">pH {simPh} <span className="text-[10px] text-slate-400">({deltas.ph > 0 ? `+${deltas.ph}` : deltas.ph})</span></span>
            </div>
            <input
              type="range"
              min="4.0"
              max="9.5"
              step="0.1"
              value={simPh}
              onChange={(e) => setSimPh(parseFloat(e.target.value))}
              className="w-full accent-[#166534] h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Nitrogen Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{t.common.nitrogen}</span>
              <span className="text-[#166534] font-black">{simN} kg/ha <span className="text-[10px] text-slate-400">({deltas.N > 0 ? `+${deltas.N}` : deltas.N})</span></span>
            </div>
            <input
              type="range"
              min="10"
              max="250"
              step="5"
              value={simN}
              onChange={(e) => setSimN(parseFloat(e.target.value))}
              className="w-full accent-[#166534] h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Phosphorus Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{t.common.phosphorus}</span>
              <span className="text-[#166534] font-black">{simP} kg/ha <span className="text-[10px] text-slate-400">({deltas.P > 0 ? `+${deltas.P}` : deltas.P})</span></span>
            </div>
            <input
              type="range"
              min="5"
              max="150"
              step="5"
              value={simP}
              onChange={(e) => setSimP(parseFloat(e.target.value))}
              className="w-full accent-[#166534] h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Potassium Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{t.common.potassium}</span>
              <span className="text-[#166534] font-black">{simK} kg/ha <span className="text-[10px] text-slate-400">({deltas.K > 0 ? `+${deltas.K}` : deltas.K})</span></span>
            </div>
            <input
              type="range"
              min="10"
              max="250"
              step="5"
              value={simK}
              onChange={(e) => setSimK(parseFloat(e.target.value))}
              className="w-full accent-[#166534] h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

          {/* Temperature Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-700">{t.common.temperature}</span>
              <span className="text-[#166534] font-black">{simTemp}°C <span className="text-[10px] text-slate-400">({deltas.temperature > 0 ? `+${deltas.temperature}` : deltas.temperature}°C)</span></span>
            </div>
            <input
              type="range"
              min="12"
              max="45"
              step="0.5"
              value={simTemp}
              onChange={(e) => setSimTemp(parseFloat(e.target.value))}
              className="w-full accent-[#166534] h-2 bg-slate-100 rounded-lg cursor-pointer"
            />
          </div>

        </div>

        {/* Right Column: Comparative Rankings & Impact Explanation */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Comparison Cards */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-900">
                {t.whatIf.comparisonTitle}
              </h3>
              <div className="flex items-center space-x-3 text-xs">
                <span className="text-slate-500 font-medium">Baseline vs Simulation</span>
              </div>
            </div>

            <div className="space-y-3">
              {comparisons.map((c: any) => {
                const isImproved = c.confidence_delta > 0;
                const isDeclined = c.confidence_delta < 0;

                return (
                  <div
                    key={c.crop_id}
                    className="p-4 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-slate-50 flex items-center justify-between gap-4 transition-all"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-slate-900">
                          {language === 'ta' ? c.tamil_name : c.crop_name}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                          Rank #{c.simulated_rank}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Baseline: {c.baseline_confidence}% (Rank #{c.baseline_rank}) → Simulated: {c.simulated_confidence}%
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      {isImproved && (
                        <span className="flex items-center text-xs font-extrabold text-emerald-800 bg-[#DCFCE7] px-2.5 py-1 rounded-full">
                          <TrendingUp className="w-3.5 h-3.5 mr-1" />
                          +{c.confidence_delta}%
                        </span>
                      )}
                      {isDeclined && (
                        <span className="flex items-center text-xs font-extrabold text-rose-800 bg-rose-100 px-2.5 py-1 rounded-full">
                          <TrendingDown className="w-3.5 h-3.5 mr-1" />
                          {c.confidence_delta}%
                        </span>
                      )}
                      {!isImproved && !isDeclined && (
                        <span className="flex items-center text-xs font-bold text-slate-500 bg-slate-200 px-2.5 py-1 rounded-full">
                          <Minus className="w-3 h-3 mr-1" />
                          0%
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Explainable AI Insights Box */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
              <Info className="w-4 h-4 text-[#166534]" />
              <span>{t.whatIf.deltaExplanation}</span>
            </h4>

            <div className="space-y-2.5">
              {insights.map((ins: string, idx: number) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 leading-relaxed flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{ins}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
