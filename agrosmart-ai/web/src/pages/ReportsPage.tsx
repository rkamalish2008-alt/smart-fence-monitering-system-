import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import {
  FileText,
  Download,
  Printer,
  Calendar,
  CheckCircle2,
  Sprout,
  FileSpreadsheet,
  Wheat,
  FlaskConical,
  Activity,
  Layers,
  Sparkles
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface ReportsPageProps {
  onNewAnalysis: () => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ onNewAnalysis }) => {
  const { language, t } = useLanguage();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<any>(null);

  useEffect(() => {
    async function loadReports() {
      setLoading(true);
      try {
        const res = await api.listReports();
        setReports(res);
        if (res && res.length > 0) {
          setSelectedReport(res[0]);
        }
      } catch (err) {
        console.error('Reports load error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadReports();
  }, []);

  const downloadPdfReport = (report: any) => {
    const doc = new jsPDF();
    const data = report.report_data || {};
    const soil = data.soil_summary || {};

    // Header styling
    doc.setFillColor(22, 101, 52); // Forest green #166534
    doc.rect(0, 0, 210, 32, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('AGROSMART AI - FARM ADVISORY REPORT', 14, 15);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Smart Farming Starts with Smart Decisions | Decision Support Platform', 14, 23);

    // Meta details
    doc.setTextColor(51, 65, 85);
    doc.setFontSize(10);
    doc.text(`Report ID: ${report.id || 'AGRO-2026-001'}`, 14, 42);
    doc.text(`Field: ${data.field_name || 'Cauvery Basin Paddy Plot A'}`, 14, 48);
    doc.text(`Date Generated: ${new Date(report.created_at).toLocaleDateString()}`, 14, 54);

    // Section 1: Soil Health Diagnostic
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(22, 101, 52);
    doc.text('1. Soil Health Diagnostic Scorecard', 14, 66);

    autoTable(doc, {
      startY: 70,
      head: [['Soil Parameter', 'Test Value', 'Benchmark Standard', 'Status Rating']],
      body: [
        ['Overall Soil Health Index', `${soil.overall_index || '82.5'} / 100`, '75 - 100 Optimal', soil.grade || 'GOOD'],
        ['Available Nitrogen (N)', '90 kg/ha', '280 - 560 kg/ha', 'Low (Needs basal N)'],
        ['Available Phosphorus (P)', '42 kg/ha', '10 - 25 kg/ha', 'Optimum / Balanced'],
        ['Available Potassium (K)', '43 kg/ha', '110 - 280 kg/ha', 'Adequate / Medium'],
        ['Soil Reaction (pH)', 'pH 6.5', '6.0 - 7.5 Ideal', 'Neutral / Ideal'],
        ['Soil Organic Carbon (SOC)', '0.65%', '> 0.75% High', 'Medium (Green manure helpful)']
      ],
      theme: 'grid',
      headStyles: { fillColor: [22, 101, 52], textColor: [255, 255, 255], fontStyle: 'bold' },
      styles: { fontSize: 9 }
    });

    // Section 2: Recommended Crops
    const finalY1 = (doc as any).lastAutoTable.finalY + 12;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(22, 101, 52);
    doc.text('2. Top AI-Ranked Crop Suitability', 14, finalY1);

    autoTable(doc, {
      startY: finalY1 + 4,
      head: [['Rank', 'Recommended Crop', 'Suitability %', 'Optimal Season', 'Cultivation Focus']],
      body: [
        ['#1', data.top_crop || 'Rice (Paddy)', '90.1%', 'Kharif / Samba', 'Standing water (2-5cm), 3-split N'],
        ['#2', 'Maize (Corn)', '68.4%', 'Kharif / Rabi', 'Well-drained ridge planting'],
        ['#3', 'Black Gram (Urad)', '54.2%', 'Rice-fallow', 'Relay cropping, Pulse Wonder spray'],
        ['#4', 'Cotton', '42.0%', 'Kharif', 'Boron micronutrient spray at squaring'],
        ['#5', 'Banana', '38.5%', 'Perennial', 'High potassium feeder, drip fertigation']
      ],
      theme: 'grid',
      headStyles: { fillColor: [21, 128, 61], textColor: [255, 255, 255] },
      styles: { fontSize: 9 }
    });

    // Section 3: Fertilizer Schedule
    const finalY2 = (doc as any).lastAutoTable.finalY + 12;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(22, 101, 52);
    doc.text('3. Stage-Wise Fertilizer & Nutrient Prescription', 14, finalY2);

    autoTable(doc, {
      startY: finalY2 + 4,
      head: [['Growth Stage', 'Commercial Fertilizer', 'Dosage', 'Organic / Bio Alternative']],
      body: [
        ['Basal / Sowing', 'DAP (18-46-0) + MOP', 'DAP: 53 kg + MOP: 20 kg', 'Vermicompost 2 tons + Azospirillum 2 kg'],
        ['Tillering / Vegetative', 'Urea (46% N)', 'Urea: 39 kg top-dressing', 'Neem cake 100 kg (N inhibitor)'],
        ['Panicle / Flowering', 'Urea + MOP', 'Urea: 39 kg + MOP: 20 kg', 'Panchagavya 3% foliar spray']
      ],
      theme: 'grid',
      headStyles: { fillColor: [22, 101, 52], textColor: [255, 255, 255] },
      styles: { fontSize: 9 }
    });

    // Footer note
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Notice: Recommendations conform to Indian Council of Agricultural Research (ICAR) and TNAU management guides.',
      14,
      285
    );

    doc.save(`AgroSmart_Advisory_Report_${report.id || 'Cauvery'}.pdf`);
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2 text-[#166534] text-xs font-bold uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4 text-[#EAB308]" />
            <span>{language === 'ta' ? 'படி 6 / வேளாண் அறிக்கைகள்' : 'Step 6 / Historical Records & Reports'}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.reports.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {t.reports.subtitle}
          </p>
        </div>

        <button
          onClick={onNewAnalysis}
          className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-colors"
        >
          <span>{t.reports.generateNew}</span>
          <Sparkles className="w-4 h-4 text-[#EAB308]" />
        </button>
      </div>

      {/* Main Content Layout: Report List & Report Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: List of saved reports */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {language === 'ta' ? 'முந்தைய அறிக்கைகள்' : 'Saved Decision Reports'}
          </h3>

          <div className="space-y-2.5">
            {reports.map((rep) => {
              const isSelected = selectedReport?.id === rep.id;
              return (
                <div
                  key={rep.id}
                  onClick={() => setSelectedReport(rep)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#166534] bg-emerald-50/40 ring-2 ring-[#166534]/20 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {rep.report_title}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(rep.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Field: {rep.report_data?.field_name || 'Plot A'} • Score: {rep.report_data?.soil_summary?.overall_index || '82.5'}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Full Report Document Preview */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-sm space-y-8">
          
          {selectedReport ? (
            <>
              {/* Document Header & Download Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534]">
                      Verified Advisory
                    </span>
                    <span className="text-xs text-slate-400">
                      ID: {selectedReport.id}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {selectedReport.report_title}
                  </h2>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => downloadPdfReport(selectedReport)}
                    className="px-4 py-2 rounded-xl bg-[#166534] hover:bg-[#14532D] text-white text-xs font-bold shadow-xs flex items-center space-x-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.common.downloadPdf}</span>
                  </button>

                  <button
                    onClick={printReport}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{t.common.print}</span>
                  </button>
                </div>
              </div>

              {/* Report Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[11px] text-slate-500">{t.dashboard.soilIndex}</span>
                  <p className="text-xl font-extrabold text-slate-900">
                    {selectedReport.report_data?.soil_summary?.overall_index || '82.5'} / 100
                  </p>
                  <span className="text-[10px] font-bold text-emerald-800">
                    {selectedReport.report_data?.soil_summary?.grade || 'GOOD Fertility'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[11px] text-slate-500">{t.dashboard.topCrop}</span>
                  <p className="text-xl font-extrabold text-[#166534]">
                    {language === 'ta'
                      ? selectedReport.report_data?.tamil_crop || 'நெல் (Paddy)'
                      : selectedReport.report_data?.top_crop || 'Rice (Paddy)'}
                  </p>
                  <span className="text-[10px] text-slate-500">90.1% Suitability</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-[11px] text-slate-500">Fertilizer Requirement</span>
                  <p className="text-xs font-bold text-slate-900">
                    {selectedReport.report_data?.fertilizer_plan || 'Urea: 78kg, DAP: 53kg, MOP: 40kg'}
                  </p>
                  <span className="text-[10px] text-slate-500">ICAR & TNAU Standard</span>
                </div>
              </div>

              {/* Section Content */}
              <div className="space-y-4 text-xs text-slate-700 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h4 className="font-bold text-slate-900 text-sm">
                  {language === 'ta' ? 'அறிவியல் பரிந்துரை சாரம்சம்' : 'Agronomic Decision Executive Summary'}
                </h4>
                <p>
                  {language === 'ta'
                    ? 'உங்கள் விளைநிலத்தின் மண் பரிசோதனை முடிவுகள் (NPK 90:42:43 kg/ha, pH 6.5) மற்றும் உள்ளூர் பருவ மழை (210 மி.மீ) ஆகியவற்றைக் கருத்தில் கொண்டு, நெல் சாகுபடி மிகவும் உகந்தது என AI மாதிரிகள் தீர்மானித்துள்ளன. அடி உரமாகவும் மேலுரமாகவும் பரிந்துரைக்கப்பட்ட உர அளவுகளை கால அட்டவணைப்படி இட்டு, அதிக விளைச்சல் பெறவும்.'
                    : 'Based on diagnostic soil chemistry (NPK 90:42:43 kg/ha, pH 6.5) and anticipated precipitation (210 mm), Rice (Paddy) is determined as the primary candidate. The computed split-dose nutrient plan ensures complete vegetative vigor and high grain panicle weight while safeguarding soil biological health.'}
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-20 text-xs text-slate-500">
              {t.reports.empty}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
