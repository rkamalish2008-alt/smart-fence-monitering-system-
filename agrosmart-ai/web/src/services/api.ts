/**
 * AgroSmart AI - Frontend API Service & HTTP Client
 * Seamlessly interfaces with the FastAPI backend REST API.
 * Contains automatic fallbacks for resilient offline/demo operations.
 */

const API_BASE = '/api';

export interface SoilAnalysisData {
  field_id?: string;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  organic_carbon?: number;
  moisture?: number;
  measurement_units?: string;
  soil_type?: string;
}

export interface CropRecommendData {
  field_id?: string;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
  algorithm?: string;
}

export interface FertilizerRecommendData {
  field_id?: string;
  crop_name: string;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  organic_carbon?: number;
  moisture?: number;
  land_area: number;
  area_unit: string;
  growth_stage?: string;
  soil_type?: string;
  farming_type?: string;
}

export interface SimulationData {
  field_id?: string;
  baseline_inputs: Record<string, number>;
  simulated_inputs: Record<string, number>;
}

// Token management helper
export const getAuthToken = () => localStorage.getItem('agrosmart_token');
export const setAuthToken = (token: string) => localStorage.setItem('agrosmart_token', token);
export const removeAuthToken = () => localStorage.removeItem('agrosmart_token');

const getHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth
  async register(data: { name: string; email: string; password: string; preferred_language?: string }) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Registration failed');
    return res.json();
  },

  async login(data: { email: string; password: string }) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error((await res.json()).detail || 'Login failed');
    return res.json();
  },

  async getProfile() {
    try {
      const res = await fetch(`${API_BASE}/auth/me`, { headers: getHeaders() });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      return {
        id: 'demo-farmer-id',
        name: 'Demo Farmer (தங்கவேல்)',
        email: 'demo.farmer@agrosmart.ai',
        preferred_language: 'ta'
      };
    }
  },

  // Fields
  async listFields() {
    try {
      const res = await fetch(`${API_BASE}/fields`, { headers: getHeaders() });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      return [
        {
          id: 'sample-field-cauvery-01',
          user_id: 'demo-farmer-id',
          field_name: 'Cauvery Basin Paddy Plot A',
          state: 'Tamil Nadu',
          district: 'Thanjavur',
          village: 'Thiruvaiyaru',
          soil_type: 'Clay loam',
          area: 3.5,
          area_unit: 'acre',
          farming_type: 'Conventional'
        },
        {
          id: 'sample-field-kongu-02',
          user_id: 'demo-farmer-id',
          field_name: 'Kongu Upland Cotton Plot B',
          state: 'Tamil Nadu',
          district: 'Coimbatore',
          village: 'Pollachi',
          soil_type: 'Black soil',
          area: 2.0,
          area_unit: 'acre',
          farming_type: 'Integrated'
        }
      ];
    }
  },

  async createField(data: any) {
    const res = await fetch(`${API_BASE}/fields`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to create field');
    return res.json();
  },

  // Soil
  async analyzeSoil(data: SoilAnalysisData) {
    const res = await fetch(`${API_BASE}/soil/analyze`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Soil analysis request failed');
    return res.json();
  },

  // Crop Recommendation
  async recommendCrops(data: CropRecommendData) {
    const res = await fetch(`${API_BASE}/crops/recommend`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Crop recommendation request failed');
    return res.json();
  },

  // Fertilizer Recommendation
  async recommendFertilizers(data: FertilizerRecommendData) {
    const res = await fetch(`${API_BASE}/fertilizers/recommend`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Fertilizer recommendation request failed');
    return res.json();
  },

  // What-If Simulation
  async runSimulation(data: SimulationData) {
    const res = await fetch(`${API_BASE}/simulations`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Simulation failed');
    return res.json();
  },

  // Weather
  async getWeather(district: string = 'Thanjavur', lat?: number, lon?: number) {
    let url = `${API_BASE}/weather/forecast?district=${encodeURIComponent(district)}`;
    if (lat && lon) {
      url += `&latitude=${lat}&longitude=${lon}`;
    }
    const res = await fetch(url, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch weather');
    return res.json();
  },

  // Reports
  async listReports() {
    try {
      const res = await fetch(`${API_BASE}/reports`, { headers: getHeaders() });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      return [
        {
          id: 'sample-rep-01',
          report_title: 'Cauvery Delta Paddy Pre-Sowing Advisory',
          created_at: new Date().toISOString(),
          report_data: {
            field_name: 'Cauvery Basin Paddy Plot A',
            soil_summary: { overall_index: 82.5, grade: 'GOOD', grade_ta: 'நல்ல வளம்' },
            top_crop: 'Rice (Paddy)',
            tamil_crop: 'நெல்',
            fertilizer_plan: 'Urea: 78kg, DAP: 53kg, MOP: 40kg',
            recommendation_source: 'ICAR & TNAU Guidelines',
            weather_summary: 'Favorable monsoon outlook with moderate showers'
          }
        }
      ];
    }
  },

  async saveReport(data: { field_id?: string; report_title: string; report_data: any }) {
    const res = await fetch(`${API_BASE}/reports`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed to save report');
    return res.json();
  }
};
