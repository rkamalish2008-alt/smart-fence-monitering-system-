import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sprout, ShieldCheck, Database, Award, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Mission */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#166534] to-[#22C55E] flex items-center justify-center text-white shadow-md">
                <Sprout className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">AgroSmart <span className="text-[#86EFAC]">AI</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.tagline}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'ta'
                ? 'வேளாண் விஞ்ஞானம் மற்றும் AI இயந்திர கற்றல் மூலம் விவசாயிகளின் சாகுபடி முடிவுகளைத் துல்லியமாக்கும் தளம்.'
                : 'Empowering farmers with data-driven crop recommendations, soil health scoring, and scientific nutrient management.'}
            </p>
          </div>

          {/* Core Agricultural Modules */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {language === 'ta' ? 'வேளாண் சேவைகள்' : 'Decision Engines'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="hover:text-emerald-400 transition-colors">
                {language === 'ta' ? 'AI பயிர் பொருத்தம்' : 'AI Crop Suitability (RF & XGBoost)'}
              </li>
              <li className="hover:text-emerald-400 transition-colors">
                {language === 'ta' ? 'சமச்சீர் உர வழிகாட்டல்' : 'Hybrid Nutrient Recommender'}
              </li>
              <li className="hover:text-emerald-400 transition-colors">
                {language === 'ta' ? 'தேசிய மண் வள அட்டை பகுப்பாய்வு' : 'Soil Health Index & Diagnostic'}
              </li>
              <li className="hover:text-emerald-400 transition-colors">
                {language === 'ta' ? 'மாற்று களச் சூழல் மாதிரி' : 'What-If Climate Simulation'}
              </li>
              <li className="hover:text-emerald-400 transition-colors">
                {language === 'ta' ? 'Open-Meteo வானிலை ஆலோசனை' : 'Weather Advisory & Alerting'}
              </li>
            </ul>
          </div>

          {/* Scientific Reference Sources */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {language === 'ta' ? 'வேளாண் தரநிலைகள்' : 'Agronomic Standards'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>ICAR Crop Nutrient Guidelines</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>TNAU Agritech Crop Management</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Database className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>National Soil Health Card Portal (SHC)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Kaggle Multi-Climatic Dataset (2,200 trials)</span>
              </li>
            </ul>
          </div>

          {/* Transparency & Disclaimer */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              {language === 'ta' ? 'பொறுப்புத் துறப்பு' : 'Scientific Disclaimer'}
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
              {language === 'ta'
                ? 'AgroSmart AI தளம் வேளாண் அறிவுறுத்தல் மற்றும் கல்வி பயன்பாட்டிற்காக உருவாக்கப்பட்டது. கள அளவிலான உரமிடுதலுக்கு உள்ளூர் மண் பரிசோதனை மைய அலுவலர்களிடம் ஆலோசனை பெறவும்.'
                : 'AgroSmart AI is designed as a precision decision-support system. While models are validated against national standards, farmers should consider local micro-climatic factors.'}
            </p>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 AgroSmart AI Platform. Built for Innovation & Agricultural Sustainability.</p>
          <div className="flex items-center space-x-6 text-[11px]">
            <span>FastAPI & PostgreSQL</span>
            <span>•</span>
            <span>Random Forest & XGBoost</span>
            <span>•</span>
            <span>Open-Meteo API</span>
            <span>•</span>
            <span>English / தமிழ்</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
