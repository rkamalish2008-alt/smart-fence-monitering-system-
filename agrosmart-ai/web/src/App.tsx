import React, { useState, useEffect } from 'react';
import { useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { FieldInfoPage } from './pages/FieldInfoPage';
import { CropRecommendPage } from './pages/CropRecommendPage';
import { FertilizerRecommendPage } from './pages/FertilizerRecommendPage';
import { SoilHealthPage } from './pages/SoilHealthPage';
import { WhatIfPage } from './pages/WhatIfPage';
import { WeatherAdvisoryPage } from './pages/WeatherAdvisoryPage';
import { ReportsPage } from './pages/ReportsPage';
import { api, getAuthToken, removeAuthToken } from './services/api';

export const App: React.FC = () => {
  const { language } = useLanguage();
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [user, setUser] = useState<any>(null);

  // Shared state across analysis flows
  const [fieldInputs, setFieldInputs] = useState<any>({
    fieldName: 'Cauvery Basin Paddy Plot A',
    state: 'Tamil Nadu',
    district: 'Thanjavur',
    village: 'Thiruvaiyaru',
    soilType: 'Clay loam',
    nitrogen: 90,
    phosphorus: 42,
    potassium: 43,
    ph: 6.5,
    organicCarbon: 0.65,
    moisture: 35.0,
    temperature: 24.5,
    humidity: 80,
    rainfall: 210,
    landArea: 2.5,
    areaUnit: 'acre',
    farmingType: 'Conventional',
    season: 'Kharif / Samba'
  });

  const [soilResult, setSoilResult] = useState<any>(null);
  const [cropResult, setCropResult] = useState<any>(null);
  const [selectedCrop, setSelectedCrop] = useState<any>(null);

  useEffect(() => {
    // Initial user profile check
    async function checkAuth() {
      const token = getAuthToken();
      if (token) {
        try {
          const profile = await api.getProfile();
          setUser(profile);
        } catch {
          setUser({ name: 'Demo Farmer', email: 'demo@agrosmart.ai' });
        }
      } else {
        // Default demo user so dashboard is interactive immediately
        setUser({ name: 'Demo Farmer (தங்கவேல்)', email: 'demo.farmer@agrosmart.ai' });
      }
    }
    checkAuth();

    // Run initial baseline diagnostic in background
    async function initBaseline() {
      try {
        const [soilRes, cropRes] = await Promise.all([
          api.analyzeSoil({
            nitrogen: 90,
            phosphorus: 42,
            potassium: 43,
            ph: 6.5,
            organic_carbon: 0.65,
            moisture: 35.0,
            soil_type: 'Clay loam'
          }),
          api.recommendCrops({
            nitrogen: 90,
            phosphorus: 42,
            potassium: 43,
            temperature: 24.5,
            humidity: 80,
            ph: 6.5,
            rainfall: 210
          })
        ]);
        setSoilResult(soilRes);
        setCropResult(cropRes);
        if (cropRes?.recommendations?.length > 0) {
          setSelectedCrop(cropRes.recommendations[0]);
        }
      } catch (err) {
        console.error('Initial baseline load error:', err);
      }
    }
    initBaseline();
  }, []);

  const handleAnalysisComplete = (soilRes: any, cropRes: any, inputs: any) => {
    setSoilResult(soilRes);
    setCropResult(cropRes);
    setFieldInputs(inputs);
    if (cropRes?.recommendations?.length > 0) {
      setSelectedCrop(cropRes.recommendations[0]);
    }
    setCurrentPage('crop');
  };

  const handleSelectCropForFertilizer = (crop: any) => {
    setSelectedCrop(crop);
    setCurrentPage('fertilizer');
  };

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
    setShowAuthModal(false);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    removeAuthToken();
    setUser(null);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      
      {/* Sticky Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        user={user}
        onOpenAuth={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />

      {/* Main Dynamic View */}
      <main className="flex-1">
        {currentPage === 'landing' && (
          <LandingPage
            onGetStarted={() => setCurrentPage('field')}
            onExploreFeature={(featureId) => setCurrentPage(featureId)}
          />
        )}

        {currentPage === 'dashboard' && (
          <DashboardPage
            onNavigate={(page) => setCurrentPage(page)}
            user={user}
          />
        )}

        {currentPage === 'field' && (
          <FieldInfoPage
            onAnalysisComplete={handleAnalysisComplete}
          />
        )}

        {currentPage === 'crop' && (
          <CropRecommendPage
            cropData={cropResult}
            onSelectCropForFertilizer={handleSelectCropForFertilizer}
            onModifyInputs={() => setCurrentPage('field')}
          />
        )}

        {currentPage === 'fertilizer' && (
          <FertilizerRecommendPage
            selectedCrop={selectedCrop}
            fieldInputs={fieldInputs}
            onModifyInputs={() => setCurrentPage('field')}
          />
        )}

        {currentPage === 'soil' && (
          <SoilHealthPage
            soilData={soilResult}
            onModifyInputs={() => setCurrentPage('field')}
            onProceedToCrop={() => setCurrentPage('crop')}
          />
        )}

        {currentPage === 'whatif' && (
          <WhatIfPage
            baselineInputs={fieldInputs}
          />
        )}

        {currentPage === 'weather' && (
          <WeatherAdvisoryPage />
        )}

        {currentPage === 'reports' && (
          <ReportsPage
            onNewAnalysis={() => setCurrentPage('field')}
          />
        )}
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative w-full max-w-md">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute -top-3 -right-3 z-10 w-8 h-8 rounded-full bg-white shadow-md text-slate-500 hover:text-slate-900 flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>
            <AuthPage
              onSuccess={handleAuthSuccess}
              onCancel={() => setShowAuthModal(false)}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};
