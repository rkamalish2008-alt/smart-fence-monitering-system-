import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import {
  CloudSun,
  Thermometer,
  Droplets,
  Wind,
  CloudRain,
  AlertTriangle,
  MapPin,
  CheckCircle2,
  Calendar,
  Sun,
  Cloud,
  CloudDrizzle,
  CloudLightning,
  Sparkles
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

export const WeatherAdvisoryPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [district, setDistrict] = useState('Thanjavur');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const districtsList = [
    { id: 'thanjavur', name: 'Thanjavur (Cauvery Delta)', ta: 'தஞ்சாவூர்' },
    { id: 'coimbatore', name: 'Coimbatore', ta: 'கோயம்புத்தூர்' },
    { id: 'madurai', name: 'Madurai', ta: 'மதுரை' },
    { id: 'tiruchirappalli', name: 'Tiruchirappalli', ta: 'திருச்சிராப்பள்ளி' },
    { id: 'salem', name: 'Salem', ta: 'சேலம்' },
    { id: 'erode', name: 'Erode', ta: 'ஈரோடு' },
    { id: 'tirunelveli', name: 'Tirunelveli', ta: 'திருநெல்வேலி' },
    { id: 'cuddalore', name: 'Cuddalore', ta: 'கடலூர்' },
    { id: 'kancheepuram', name: 'Kancheepuram', ta: 'காஞ்சிபுரம்' },
    { id: 'mandya', name: 'Mandya (Karnataka)', ta: 'மாண்டியா' },
    { id: 'guntur', name: 'Guntur (Andhra Pradesh)', ta: 'குண்டூர்' }
  ];

  useEffect(() => {
    async function loadWeather() {
      setLoading(true);
      try {
        const res = await api.getWeather(district);
        setWeatherData(res);
      } catch (err) {
        console.error('Weather load error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadWeather();
  }, [district]);

  const current = weatherData?.current || {};
  const forecast = weatherData?.daily_forecast || [];
  const advisories = language === 'ta' ? weatherData?.advisories_ta || [] : weatherData?.advisories_en || [];

  // Chart data
  const chartData = forecast.map((f: any) => ({
    date: f.date.includes('-') ? f.date.split('-').slice(1).join('/') : f.date,
    tempMax: f.temp_max,
    tempMin: f.temp_min,
    rain: f.precipitation_sum
  }));

  const getWeatherIcon = (iconName: string) => {
    switch (iconName) {
      case 'cloud-rain':
      case 'cloud-drizzle':
        return <CloudRain className="w-5 h-5 text-sky-600" />;
      case 'cloud-lightning':
        return <CloudLightning className="w-5 h-5 text-amber-500" />;
      case 'cloud-sun':
        return <CloudSun className="w-5 h-5 text-amber-500" />;
      case 'cloud':
        return <Cloud className="w-5 h-5 text-slate-500" />;
      default:
        return <Sun className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2 text-[#166534] text-xs font-bold uppercase tracking-wider mb-1">
            <CloudSun className="w-4 h-4 text-[#EAB308]" />
            <span>{language === 'ta' ? 'படி 5 / வேளாண் வானிலை' : 'Step 5 / Agricultural Meteorology'}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.weather.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {t.weather.subtitle}
          </p>
        </div>

        {/* District Selector */}
        <div className="flex items-center space-x-2 self-start md:self-auto">
          <MapPin className="w-4 h-4 text-[#166534]" />
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
          >
            {districtsList.map((d) => (
              <option key={d.id} value={d.id}>
                {language === 'ta' ? d.ta : d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Current Microclimate Banner */}
      <div className="bg-gradient-to-r from-sky-900 via-emerald-900 to-slate-950 text-white rounded-3xl p-8 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold">
              <span>{weatherData?.location?.district || district}</span>
              <span>•</span>
              <span>Open-Meteo API</span>
            </div>
            <div className="flex items-baseline space-x-3">
              <span className="text-5xl font-black">{current.temperature}°C</span>
              <span className="text-sm font-semibold text-sky-200">
                {language === 'ta' ? current.condition_ta : current.condition_en}
              </span>
            </div>
            <p className="text-xs text-sky-100/80">
              {language === 'ta' ? '7-நாள் மொத்த மழை எதிர்பார்ப்பு:' : 'Total 7-day predicted rainfall:'}{' '}
              <span className="font-bold text-[#86EFAC]">{weatherData?.total_7day_rainfall_mm || 0} mm</span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10 space-y-1">
              <Droplets className="w-4 h-4 text-sky-300 mx-auto" />
              <p className="text-[11px] text-sky-200">Humidity</p>
              <p className="text-base font-bold text-white">{current.humidity}%</p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10 space-y-1">
              <CloudRain className="w-4 h-4 text-sky-300 mx-auto" />
              <p className="text-[11px] text-sky-200">Precipitation</p>
              <p className="text-base font-bold text-white">{current.precipitation} mm</p>
            </div>
            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs border border-white/10 space-y-1">
              <Wind className="w-4 h-4 text-sky-300 mx-auto" />
              <p className="text-[11px] text-sky-200">Wind Speed</p>
              <p className="text-base font-bold text-white">{current.wind_speed} km/h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contextual Agricultural Advisories */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>{t.weather.alertsTitle}</span>
          </h3>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
            Field Grounded
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {advisories.map((adv: any, idx: number) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-900">{adv.category}</span>
                  <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-200 text-amber-900">
                    {adv.urgency}
                  </span>
                </div>
                <p className="text-xs text-amber-950/80 leading-relaxed">{adv.message}</p>
              </div>

              <div className="pt-2 border-t border-amber-200/60 flex items-center space-x-1.5 text-[11px] font-bold text-[#166534]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{adv.action}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7-Day Weather Cards Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-[#166534]" />
          <span>{t.weather.sevenDayTitle}</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {forecast.map((f: any, idx: number) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3 text-center flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                  {f.date.includes('-') ? f.date.split('-').slice(1).join('/') : f.date}
                </p>
                <div className="w-8 h-8 mx-auto my-2 flex items-center justify-center">
                  {getWeatherIcon(f.icon)}
                </div>
                <p className="text-[11px] font-semibold text-slate-700 truncate">
                  {language === 'ta' ? f.condition_ta : f.condition_en}
                </p>
              </div>

              <div className="space-y-1 pt-2 border-t border-slate-100">
                <div className="flex justify-center space-x-2 text-xs font-bold">
                  <span className="text-slate-900">{f.temp_max}°</span>
                  <span className="text-slate-400 font-normal">{f.temp_min}°</span>
                </div>
                <p className="text-[10px] text-sky-600 font-semibold">
                  💧 {f.precipitation_sum} mm
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recharts Area Chart for 7-Day Temp & Rain */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
        <h4 className="text-sm font-bold text-slate-900">
          {language === 'ta' ? '7-நாள் வெப்பநிலை & மழைப்போக்கு வரைபடம்' : '7-Day Temperature (°C) & Rainfall Trends'}
        </h4>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#166534" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#166534" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284C7" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#0284C7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '11px' }} />
              <Area type="monotone" dataKey="tempMax" stroke="#166534" fillOpacity={1} fill="url(#tempGrad)" name="Max Temp (°C)" />
              <Area type="monotone" dataKey="rain" stroke="#0284C7" fillOpacity={1} fill="url(#rainGrad)" name="Rain (mm)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
