import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api, setAuthToken } from '../services/api';
import { Sprout, Lock, Mail, User, Languages, Check, ArrowRight, ShieldCheck } from 'lucide-react';

interface AuthPageProps {
  onSuccess: (userData: any) => void;
  onCancel: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess, onCancel }) => {
  const { language, setLanguage, t } = useLanguage();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [prefLang, setPrefLang] = useState<string>(language);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      if (isRegister) {
        const res = await api.register({
          name: name.trim(),
          email: email.trim(),
          password,
          preferred_language: prefLang
        });
        setAuthToken(res.access_token);
        setLanguage(prefLang as any);
        onSuccess(res);
      } else {
        const res = await api.login({
          email: email.trim(),
          password
        });
        setAuthToken(res.access_token);
        if (res.preferred_language) {
          setLanguage(res.preferred_language as any);
        }
        onSuccess(res);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    const demoUser = {
      user_id: 'demo-farmer-id',
      name: 'Thangavel Raman (தங்கவேல்)',
      email: 'thangavel.farmer@agrosmart.ai',
      preferred_language: language
    };
    setAuthToken('demo-jwt-token-active');
    onSuccess(demoUser);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200/90 shadow-xl p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] text-[#166534] mx-auto flex items-center justify-center shadow-xs">
            <Sprout className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {isRegister
              ? (language === 'ta' ? 'விவசாயி புதிய கணக்கு' : 'Create Farmer Account')
              : (language === 'ta' ? 'விவசாயி உள்நுழைவு' : 'Farmer Sign In')}
          </h2>
          <p className="text-xs text-slate-500">
            {isRegister
              ? (language === 'ta' ? 'உங்கள் விளைநிலத்தை நிர்வகிக்க பதிவு செய்க' : 'Register your farm holdings for AI decision support')
              : (language === 'ta' ? 'உங்கள் பரிந்துரைகள் மற்றும் அறிக்கைகளைப் பெற' : 'Access your personalized recommendations and farm records')}
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-bold text-slate-600">
          <button
            type="button"
            onClick={() => { setIsRegister(false); setErrorMsg(''); }}
            className={`flex-1 py-2 rounded-lg transition-all ${
              !isRegister ? 'bg-white text-[#166534] shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            {language === 'ta' ? 'உள்நுழைவு' : 'Sign In'}
          </button>
          <button
            type="button"
            onClick={() => { setIsRegister(true); setErrorMsg(''); }}
            className={`flex-1 py-2 rounded-lg transition-all ${
              isRegister ? 'bg-white text-[#166534] shadow-xs' : 'hover:text-slate-900'
            }`}
          >
            {language === 'ta' ? 'புதிய பதிவு' : 'Register'}
          </button>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === 'ta' ? 'முழுப் பெயர்' : 'Full Name'}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={language === 'ta' ? 'உதாரணம்: முருகன்' : 'e.g. Murugan Raman'}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {language === 'ta' ? 'மின்னஞ்சல் முகவரி' : 'Email Address'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="farmer@agrosmart.ai"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {language === 'ta' ? 'கடவுச்சொல்' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#166534] focus:outline-hidden"
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {language === 'ta' ? 'விருப்பமான மொழி' : 'Preferred Language'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPrefLang('en')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                    prefLang === 'en'
                      ? 'border-[#166534] bg-[#DCFCE7]/50 text-[#166534]'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setPrefLang('ta')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                    prefLang === 'ta'
                      ? 'border-[#166534] bg-[#DCFCE7]/50 text-[#166534]'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  தமிழ் (Tamil)
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold shadow-md shadow-emerald-900/10 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            <span>{loading ? t.common.loading : (isRegister ? t.nav.register : t.nav.login)}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Demo One-Click Login */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <div className="text-center text-[11px] text-slate-400">
            {language === 'ta' ? 'அல்லது விரைவு மாதிரி கணக்கில் நுழைய' : 'Or explore immediately without creating an account'}
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full py-2.5 rounded-xl bg-[#DCFCE7]/70 hover:bg-[#DCFCE7] border border-[#86EFAC] text-[#166534] text-xs font-bold flex items-center justify-center space-x-2 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-[#166534]" />
            <span>{language === 'ta' ? 'மாதிரி விவசாயி கணக்குடன் நுழைக (1-Click)' : 'Sign In as Demo Farmer (Cauvery Delta)'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
