import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import {
  Sprout,
  LayoutGrid,
  Activity,
  Wheat,
  FlaskConical,
  CloudSun,
  PlusCircle,
  Sliders,
  FileText,
  ArrowRight,
  TrendingUp,
  MapPin,
  Calendar,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
  user: any;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate, user }) => {
  const { language, t } = useLanguage();
  const [fields, setFields] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>(null);
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [fieldsData, weatherData, reportsData] = await Promise.all([
          api.listFields(),
          api.getWeather('Thanjavur'),
          api.listReports()
        ]);
        setFields(fieldsData);
        setWeather(weatherData);
        setReports(reportsData);
      } catch (e) {
        console.error('Dashboard data fetch error:', e);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#166534] via-[#15803D] to-[#166534] rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(ellipse_at_top_right,white,transparent)]" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-semibold">
              <Calendar className="w-3.5 h-3.5" />
              <span>{new Date().toLocaleDateString(language === 'ta' ? 'ta-IN' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {language === 'ta' ? `வணக்கம், ${user?.name || 'விவசாயி'}!` : `Welcome back, ${user?.name || 'Farmer'}!`}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl font-normal">
              {t.dashboard.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('field')}
              className="px-5 py-2.5 rounded-xl bg-white text-[#166534] hover:bg-slate-50 text-xs font-bold shadow-sm flex items-center space-x-2 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{language === 'ta' ? 'புதிய மண் பரிசோதனை' : 'New Soil Diagnostic'}</span>
            </button>
            <button
              onClick={() => onNavigate('whatif')}
              className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/20 text-white text-xs font-bold backdrop-blur-sm border border-white/20 flex items-center space-x-2 transition-all"
            >
              <Sliders className="w-4 h-4 text-[#EAB308]" />
              <span>{t.dashboard.runWhatIf}</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Fields */}
        <div
          onClick={() => onNavigate('field')}
          className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {t.dashboard.totalFields}
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#166534] flex items-center justify-center group-hover:scale-105 transition-transform">
              <LayoutGrid className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900">{fields.length}</span>
            <span className="text-xs text-slate-500 font-medium">{language === 'ta' ? 'விளைநிலங்கள்' : 'registered plots'}</span>
          </div>
          <p className="text-[11px] text-emerald-700 mt-2 font-medium flex items-center">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
            <span>{language === 'ta' ? 'நில விவரங்கள் தயார்' : 'Geocoded & Active'}</span>
          </p>
        </div>

        {/* Soil Health Score */}
        <div
          onClick={() => onNavigate('soil')}
          className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {t.dashboard.soilIndex}
            </span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900">82.5</span>
            <span className="text-xs text-slate-500 font-medium">/ 100</span>
          </div>
          <div className="mt-2 flex items-center space-x-1.5">
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              {language === 'ta' ? 'நல்ல வளம் (Good)' : 'GOOD Fertility'}
            </span>
          </div>
        </div>

        {/* Primary Recommended Crop */}
        <div
          onClick={() => onNavigate('crop')}
          className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {t.dashboard.topCrop}
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#166534] flex items-center justify-center group-hover:scale-105 transition-transform">
              <Wheat className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-slate-900">
              {language === 'ta' ? 'நெல் (Paddy)' : 'Rice (Paddy)'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 font-medium flex items-center">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 mr-1" />
            <span>90.1% Suitability Confidence</span>
          </p>
        </div>

        {/* Weather Info */}
        <div
          onClick={() => onNavigate('weather')}
          className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {t.dashboard.weatherTitle}
            </span>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <CloudSun className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-slate-900">
              {weather?.current?.temperature || 29}°C
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {language === 'ta' ? weather?.current?.condition_ta || 'பகுதி மேகமூட்டம்' : weather?.current?.condition_en || 'Partly Cloudy'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 font-medium flex items-center">
            <MapPin className="w-3 h-3 text-slate-400 mr-1" />
            <span>{weather?.location?.district || 'Thanjavur'}</span>
          </p>
        </div>

      </div>

      {/* Main Dashboard Section: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols): Quick Access & Current Plot Spotlight */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Quick Actions Panel */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              {t.dashboard.quickActions}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={() => onNavigate('field')}
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#DCFCE7]/40 border border-slate-100 hover:border-emerald-200 text-left transition-all group"
              >
                <PlusCircle className="w-5 h-5 text-[#166534] mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-slate-900">{language === 'ta' ? 'மண் பரிசோதனை' : 'Soil Health Entry'}</p>
                <p className="text-[10px] text-slate-500 mt-1">{language === 'ta' ? 'NPK & pH உள்ளீடு' : 'Input NPK Card'}</p>
              </button>

              <button
                onClick={() => onNavigate('crop')}
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#DCFCE7]/40 border border-slate-100 hover:border-emerald-200 text-left transition-all group"
              >
                <Wheat className="w-5 h-5 text-amber-600 mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-slate-900">{language === 'ta' ? 'பயிர் பரிந்துரை' : 'Crop Ranking'}</p>
                <p className="text-[10px] text-slate-500 mt-1">{language === 'ta' ? 'AI 5 பயிர்கள்' : 'Top 5 AI Suitability'}</p>
              </button>

              <button
                onClick={() => onNavigate('fertilizer')}
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#DCFCE7]/40 border border-slate-100 hover:border-emerald-200 text-left transition-all group"
              >
                <FlaskConical className="w-5 h-5 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-slate-900">{language === 'ta' ? 'உரக் கணக்கீடு' : 'Fertilizer Dose'}</p>
                <p className="text-[10px] text-slate-500 mt-1">{language === 'ta' ? 'யூரியா, DAP, பொட்டாஷ்' : 'Stage-wise Schedule'}</p>
              </button>

              <button
                onClick={() => onNavigate('reports')}
                className="p-4 rounded-xl bg-slate-50 hover:bg-[#DCFCE7]/40 border border-slate-100 hover:border-emerald-200 text-left transition-all group"
              >
                <FileText className="w-5 h-5 text-sky-600 mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-slate-900">{language === 'ta' ? 'PDF அறிக்கை' : 'Export Reports'}</p>
                <p className="text-[10px] text-slate-500 mt-1">{language === 'ta' ? 'பதிவிறக்கம் செய்க' : 'Printable PDF File'}</p>
              </button>
            </div>
          </div>

          {/* Registered Plots Table / Cards */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                {language === 'ta' ? 'உங்கள் பதிவுசெய்த விளைநிலங்கள்' : 'Registered Field Holdings'}
              </h3>
              <button
                onClick={() => onNavigate('field')}
                className="text-xs font-bold text-[#166534] hover:underline flex items-center space-x-1"
              >
                <span>{language === 'ta' ? '+ புதிய நிலம்' : '+ Add Field'}</span>
              </button>
            </div>

            <div className="space-y-3">
              {fields.map((field) => (
                <div
                  key={field.id}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-900">{field.field_name}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#DCFCE7] text-[#166534]">
                        {field.area} {field.area_unit}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 flex items-center space-x-2">
                      <span>{field.village}, {field.district}, {field.state}</span>
                      <span>•</span>
                      <span className="text-slate-600 font-medium">{field.soil_type}</span>
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onNavigate('soil')}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-medium transition-colors"
                    >
                      {language === 'ta' ? 'மண் வளம்' : 'Soil Card'}
                    </button>
                    <button
                      onClick={() => onNavigate('crop')}
                      className="px-3 py-1.5 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold shadow-xs transition-colors"
                    >
                      {language === 'ta' ? 'பரிந்துரை' : 'Recommend'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (1 Col): Weather Alerts & Latest Activity */}
        <div className="space-y-8">
          
          {/* Active Agricultural Weather Advisory */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                <CloudSun className="w-5 h-5 text-sky-600" />
                <span>{language === 'ta' ? 'வானிலை ஆலோசனை' : 'Weather Advisory'}</span>
              </h3>
              <span className="text-[11px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">
                Live Open-Meteo
              </span>
            </div>

            {weather?.advisories_en && weather.advisories_en.length > 0 ? (
              <div className="space-y-3">
                {weather.advisories_en.slice(0, 2).map((adv: any, i: number) => {
                  const taAdv = weather.advisories_ta ? weather.advisories_ta[i] : null;
                  return (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-900 flex items-center space-x-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                          <span>{language === 'ta' && taAdv ? taAdv.category : adv.category}</span>
                        </span>
                        <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-200 text-amber-900">
                          {adv.urgency}
                        </span>
                      </div>
                      <p className="text-[11px] text-amber-950/80 leading-relaxed">
                        {language === 'ta' && taAdv ? taAdv.message : adv.message}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 text-xs text-slate-500 text-center">
                {language === 'ta' ? 'வானிலை சாதகமாக உள்ளது; எச்சரிக்கைகள் இல்லை.' : 'Microclimate conditions normal. No adverse alerts.'}
              </div>
            )}

            <button
              onClick={() => onNavigate('weather')}
              className="w-full py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center space-x-1"
            >
              <span>{language === 'ta' ? '7-நாள் முழு அறிக்கை' : 'View 7-Day Forecast'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Recent Activity Log */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              {t.dashboard.recentActivities}
            </h3>

            <div className="space-y-3">
              {reports.slice(0, 3).map((rep) => (
                <div
                  key={rep.id}
                  onClick={() => onNavigate('reports')}
                  className="p-3.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{rep.report_title}</span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(rep.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {rep.report_data?.top_crop || 'Paddy Plot'} • Score: {rep.report_data?.soil_summary?.overall_index || '82.5'}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
