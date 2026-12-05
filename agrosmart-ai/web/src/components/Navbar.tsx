import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Sprout,
  LayoutDashboard,
  FileSpreadsheet,
  Wheat,
  FlaskConical,
  Activity,
  Sliders,
  CloudSun,
  FileText,
  Languages,
  Menu,
  X,
  UserCheck
} from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  user: any;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  user,
  onOpenAuth,
  onLogout
}) => {
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'field', label: t.nav.fieldInfo, icon: FileSpreadsheet },
    { id: 'crop', label: t.nav.cropRecommend, icon: Wheat },
    { id: 'fertilizer', label: t.nav.fertilizer, icon: FlaskConical },
    { id: 'soil', label: t.nav.soilHealth, icon: Activity },
    { id: 'whatif', label: t.nav.whatIf, icon: Sliders },
    { id: 'weather', label: t.nav.weather, icon: CloudSun },
    { id: 'reports', label: t.nav.reports, icon: FileText },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div
            onClick={() => handleNavClick('landing')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#166534] to-[#22C55E] flex items-center justify-center text-white shadow-md shadow-emerald-900/10 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-bold tracking-tight text-[#166534]">AgroSmart</span>
                <span className="text-xs uppercase font-extrabold px-1.5 py-0.5 rounded bg-[#DCFCE7] text-[#166534] border border-[#86EFAC]/60">
                  AI
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-700 hidden sm:block">
                {language === 'ta' ? 'விவசாய நுண்ணறிவு தளம்' : 'Decision-Support Platform'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#166534] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#166534] hover:bg-[#DCFCE7]/40'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#EAB308]' : 'text-slate-700'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Actions: Language & User */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Language Toggle Pill */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full border border-emerald-200 bg-[#DCFCE7]/40 hover:bg-[#DCFCE7] text-[#166534] text-xs font-semibold shadow-xs transition-colors"
              title="Toggle English / தமிழ்"
            >
              <Languages className="w-3.5 h-3.5 text-[#166534]" />
              <span>{language === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>

            {/* User status */}
            {user ? (
              <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700">
                <UserCheck className="w-4 h-4 text-emerald-600" />
                <span className="max-w-[110px] truncate">{user.name || 'Farmer'}</span>
                <button
                  onClick={onLogout}
                  className="text-xs text-rose-700 hover:underline ml-1 font-semibold"
                >
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="px-4 py-2 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold shadow-sm shadow-emerald-900/10 transition-colors"
              >
                {t.nav.login}
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 xl:hidden">
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded-full border border-emerald-200 bg-[#DCFCE7]/40 text-[#166534] text-xs font-bold"
            >
              {language === 'en' ? 'தமிழ்' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-emerald-100 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center space-x-3 w-full px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#166534] text-white'
                    : 'text-slate-700 hover:bg-[#DCFCE7]/40 hover:text-[#166534]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#EAB308]' : 'text-slate-700'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            {user ? (
              <div className="flex items-center justify-between w-full">
                <span className="text-xs text-slate-600 font-medium">{user.name}</span>
                <button
                  onClick={onLogout}
                  className="text-xs text-rose-700 font-bold hover:underline"
                >
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <button
                onClick={() => { onOpenAuth(); setMobileMenuOpen(false); }}
                className="w-full py-2.5 rounded-lg bg-[#166534] text-white text-xs font-bold text-center"
              >
                {t.nav.login}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
