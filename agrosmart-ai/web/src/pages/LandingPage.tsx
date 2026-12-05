import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Wheat,
  FlaskConical,
  Activity,
  Sliders,
  CloudSun,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  ChevronRight
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onExploreFeature: (featureId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onGetStarted,
  onExploreFeature
}) => {
  const { language, t } = useLanguage();

  const features = [
    {
      id: 'crop',
      title: language === 'ta' ? 'AI பயிர் பொருத்தம்' : 'AI-Based Crop Recommendation',
      desc: language === 'ta'
        ? 'மண்ணின் NPK சத்து, மழை, வெப்பநிலை மற்றும் pH அடிப்படையில் சிறந்த 5 பயிர்களை வரிசைப்படுத்துகிறது.'
        : 'Predicts the top 5 most suitable crops using Random Forest and XGBoost models trained on multi-climatic trials.',
      icon: Wheat,
      badge: '99.5% Accuracy'
    },
    {
      id: 'fertilizer',
      title: language === 'ta' ? 'சமச்சீர் உர வழிகாட்டல்' : 'Precision Fertilizer Guidance',
      desc: language === 'ta'
        ? 'மண் சத்துக் குறைபாட்டைக் கணக்கிட்டு வேதியியல், இயற்கை உரம் மற்றும் உயிரி உர அளவுகளைத் தருகிறது.'
        : 'Calculates verified NPK deficits to prescribe stage-wise chemical, organic manure, and biofertilizer applications.',
      icon: FlaskConical,
      badge: 'ICAR / TNAU'
    },
    {
      id: 'soil',
      title: language === 'ta' ? 'மண் வள பகுப்பாய்வு' : 'Soil Health & Fertility Scoring',
      desc: language === 'ta'
        ? 'தேசிய மண் வள அட்டை வழிகாட்டுதலின் படி தழை, மணி, சாம்பல் சத்து மற்றும் pH நிலையை மதிப்பிடுகிறது.'
        : 'Diagnostic evaluation of macronutrients, organic carbon, and pH reaction with clear remediation steps.',
      icon: Activity,
      badge: 'SHC Benchmarks'
    },
    {
      id: 'whatif',
      title: language === 'ta' ? 'மாற்று களச் சூழல் மாதிரி' : 'What-If Condition Simulation',
      desc: language === 'ta'
        ? 'மழை குறைவு அல்லது உர மாற்றங்களைச் சோதித்து பயிர் பொருத்தம் எவ்வாறு மாறும் என்பதை அறிக.'
        : 'Interactive sensitivity modeling: slide rainfall, pH, and nutrients to project shifts in crop rankings.',
      icon: Sliders,
      badge: 'Scenario Modeling'
    },
    {
      id: 'weather',
      title: language === 'ta' ? 'வானிலை சார்ந்த வேளாண் ஆலோசனை' : 'Weather-Driven Agricultural Advisory',
      desc: language === 'ta'
        ? 'நேரலை வானிலை மற்றும் 7-நாள் முன்னறிவிப்பின் அடிப்படையில் மருந்து தெளிப்பு மற்றும் பாசன ஆலோசனை.'
        : 'Real-time microclimate metrics and 7-day forecasts from Open-Meteo providing actionable field advisories.',
      icon: CloudSun,
      badge: 'Live Forecast'
    },
    {
      id: 'reports',
      title: language === 'ta' ? 'விவசாயி அறிக்கை & PDF' : 'Downloadable Decision Reports',
      desc: language === 'ta'
        ? 'உங்கள் விளைநிலத்திற்கான முழுமையான பரிந்துரைகளை ஒரே கிளிக்கில் PDF அறிக்கையாகப் பதிவிறக்கவும்.'
        : 'Archive diagnostic results, compare seasonal tests, and generate print-ready agronomic PDF reports.',
      icon: FileCheck2,
      badge: 'PDF Export'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: language === 'ta' ? 'நில விவரங்களை உள்ளிடுக' : 'Enter Field & Soil Data',
      desc: language === 'ta' ? 'மண் பரிசோதனை அட்டை அல்லது உங்களின் தோராய NPK, pH மதிப்புகளை உள்ளிடவும்.' : 'Provide soil test values (N-P-K, pH, organic carbon) or select a pre-configured agro-climatic preset.'
    },
    {
      step: '02',
      title: language === 'ta' ? 'AI பயிர் பரிந்துரையைப் பெறுக' : 'AI Recommends Top Crops',
      desc: language === 'ta' ? 'எங்கள் இயந்திர கற்றல் மாதிரி உங்கள் நில சூழலுக்கு உகந்த 5 பயிர்களை வரிசைப்படுத்தும்.' : 'Dual machine learning models evaluate 22 crops to rank the top 5 with probability confidence and agronomic explanations.'
    },
    {
      step: '03',
      title: language === 'ta' ? 'மண் வளம் & உரத் திட்டம்' : 'Get Tailored Fertilizer Plan',
      desc: language === 'ta' ? 'தேர்ந்தெடுத்த பயிருக்கான சரியான வேதியியல், இயற்கை மற்றும் உயிரி உர அட்டவணை கிடைக்கும்.' : 'Our hybrid agronomic engine computes the exact nutrient deficit and specifies basal, tillering, and flowering dosages.'
    },
    {
      step: '04',
      title: language === 'ta' ? 'வானிலை & அறிக்கை பதிவிறக்கம்' : 'Check Weather & Export PDF',
      desc: language === 'ta' ? 'மழை முன்னறிவிப்பை அறிந்து மருந்து தெளிக்க உகந்த நேரத்தைத் திட்டமிட்டு PDF அறிக்கையைப் பெறலாம்.' : 'Review microclimate alerts for spray safety and download comprehensive bilingual farmer reports for offline use.'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.emerald.100),theme(colors.slate.50))] opacity-60" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#DCFCE7] border border-[#86EFAC]/70 text-[#166534] text-xs font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#EAB308]" />
              <span>{language === 'ta' ? '2026 அடுத்த தலைமுறை விவசாய நுண்ணறிவு' : 'Next-Gen Precision Agricultural AI'}</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              {language === 'ta' ? (
                <>
                  புத்திசாலித்தனமான விவசாயம் <br />
                  <span className="text-[#166534] underline decoration-[#EAB308]/60 decoration-wavy decoration-2">
                    புத்திசாலித்தனமான முடிவுகளுடன்
                  </span> தொடங்கும்.
                </>
              ) : (
                <>
                  Smart Farming Starts with <br />
                  <span className="text-[#166534] underline decoration-[#EAB308]/60 decoration-wavy decoration-2">
                    Smart Decisions.
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              {t.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onGetStarted}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white font-bold text-sm shadow-lg shadow-emerald-900/20 flex items-center justify-center space-x-2 group transition-all"
              >
                <span>{language === 'ta' ? 'பரிசோதனையைத் தொடங்குங்கள்' : 'Get Started Now'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => onExploreFeature('field')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm shadow-sm transition-all"
              >
                {language === 'ta' ? 'மாதிரி விளைநிலத்தை ஆராய்க' : 'Try Live Diagnostic Demo'}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>ICAR & TNAU Grounded</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Soil Health Card Compatible</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>English & தமிழ் Support</span>
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {language === 'ta' ? 'அனைத்து வேளாண் தீர்வுகளும் ஒரே தளத்தில்' : 'Six Comprehensive Agricultural Engines'}
          </h2>
          <p className="text-sm text-slate-600">
            {language === 'ta'
              ? 'பயிர் தேர்வு முதல் உர திட்டமிடல், மண் வளம் மற்றும் வானிலை எச்சரிக்கை வரை அனைத்தும் ஒருங்கிணைக்கப்பட்டுள்ளது.'
              : 'End-to-end precision tools bridging artificial intelligence with verified agricultural science.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.id}
                onClick={() => onExploreFeature(f.id)}
                className="group relative bg-white p-7 rounded-2xl border border-slate-200/80 hover:border-emerald-300 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#166534] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {f.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#166534] transition-colors mb-2.5">
                    {f.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>

                <div className="pt-6 flex items-center text-xs font-bold text-[#166534] group-hover:underline">
                  <span>{language === 'ta' ? 'ஆராய்க' : 'Explore Engine'}</span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works Workflow */}
      <section className="bg-slate-50 border-y border-slate-200/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#166534]">
              {language === 'ta' ? 'எளிமையான 4 படிகள்' : 'Step-by-Step Workflow'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {language === 'ta' ? 'அக்ரோஸ்மார்ட் AI எவ்வாறு செயல்படுகிறது?' : 'How AgroSmart AI Guides Your Farming'}
            </h2>
            <p className="text-sm text-slate-600">
              {language === 'ta'
                ? 'விவசாயிகளுக்கு ஏற்ற எளிய மொழியில் தரவு உள்ளீடு முதல் கள உர அட்டவணை வரை.'
                : 'From soil card entry to harvest-maximizing nutrient schedules in seconds.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflowSteps.map((step, idx) => (
              <div key={idx} className="relative bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs">
                <div className="text-2xl font-black text-[#166534]/20 mb-3">
                  {step.step}
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-2">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crop & Fertilizer Introduction Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Crop spotlight */}
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
              <Cpu className="w-3.5 h-3.5 text-amber-600" />
              <span>{language === 'ta' ? 'துல்லிய AI மாதிரி' : 'Dual AI Architecture'}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {language === 'ta'
                ? 'உங்கள் நிலத்திற்கு ஏற்ற பயிரை சரியாக கண்டறியுங்கள்'
                : 'Scientifically Match Crops to Your Land Conditions'}
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed">
              {language === 'ta'
                ? 'மண்ணின் தழைச்சத்து, மணிச்சத்து, சாம்பல்சத்து, pH அளவு மற்றும் எதிர்பார்க்கப்படும் பருவ மழையைக் கணக்கில் கொண்டு, உங்கள் நிலத்தில் அதிக மகசூல் தரக்கூடிய 5 பயிர்களை வரிசைப்படுத்துகிறது. தற்காலிக அல்லது உறுதிப்படுத்தப்படாத அனுமானங்களைத் தவிர்த்து, உண்மையான மாதிரிக் கணிப்புகளை மட்டுமே காட்டுகிறது.'
                : 'Every field is biologically unique. AgroSmart AI evaluates your soil chemistry alongside seasonal temperature, humidity, and rainfall to project top-yielding crops with explainable physiological reasoning.'}
            </p>

            <ul className="space-y-3 text-xs text-slate-700 font-medium">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#166534]" />
                <span>{language === 'ta' ? '22 முக்கிய இந்திய பயிர்களை உள்ளடக்கியது (தானியம், பயறு, பழம், நார்பயிர்)' : 'Covers 22 crops including Rice, Maize, Cotton, Pulses, Banana, Fruits, Coffee'}</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#166534]" />
                <span>{language === 'ta' ? 'உறுதியான நம்பகத்தன்மை சதவீதம் மற்றும் தற்காலிக எச்சரிக்கை குறிகாட்டிகள்' : 'Real probability confidence scores with provisional outlier detection'}</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#166534]" />
                <span>{language === 'ta' ? 'பயிர்களின் ஒப்பீட்டு அட்டவணை மற்றும் சாகுபடி வழிகாட்டல்கள்' : 'Side-by-side comparison tables and critical cultivation advisories'}</span>
              </li>
            </ul>

            <button
              onClick={() => onExploreFeature('crop')}
              className="px-6 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold shadow-sm flex items-center space-x-2 transition-all"
            >
              <span>{language === 'ta' ? 'பயிர் வழிகாட்டலை சோதிக்க' : 'Test Crop Recommendation'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right: Fertilizer spotlight card */}
          <div className="bg-gradient-to-br from-[#166534] to-[#14532D] text-white p-8 rounded-3xl shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-[#86EFAC]">
                <FlaskConical className="w-6 h-6" />
              </div>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#EAB308] text-slate-900">
                Balanced N-P-K
              </span>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-2">
                {language === 'ta' ? 'சமச்சீர் உர மேலாண்மை திட்டம்' : 'Verified Agronomic Fertilizer Engine'}
              </h4>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                {language === 'ta'
                  ? 'ஊகங்களின் அடிப்படையில் இல்லாமல், பயிரின் ஊட்டச்சத்து தேவை மற்றும் மண்ணின் குறைபாட்டைக் கணக்கிட்டு துல்லியமான அளவுகளை (மூட்டை மற்றும் கிலோ கணக்கில்) வழங்குகிறது.'
                  : 'Never invent fertilizer dosages. Our hybrid engine computes exact commercial bag counts (Urea, DAP, MOP) while recommending organic amendments and biofertilizers.'}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-white/10 p-4 rounded-2xl backdrop-blur-xs text-center">
              <div>
                <p className="text-[11px] text-emerald-200">Chemical</p>
                <p className="text-sm font-bold text-white">Urea & DAP</p>
              </div>
              <div className="border-x border-white/15">
                <p className="text-[11px] text-emerald-200">Organic</p>
                <p className="text-sm font-bold text-white">Vermicompost</p>
              </div>
              <div>
                <p className="text-[11px] text-emerald-200">Biofertilizer</p>
                <p className="text-sm font-bold text-white">Azospirillum</p>
              </div>
            </div>

            <button
              onClick={() => onExploreFeature('fertilizer')}
              className="w-full py-3 rounded-xl bg-white hover:bg-slate-100 text-[#166534] text-xs font-bold transition-colors"
            >
              {language === 'ta' ? 'உர வழிகாட்டலை அறிய' : 'Calculate Fertilizer Dosage'}
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
