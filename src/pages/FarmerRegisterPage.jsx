import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Sprout,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  FileText,
  MapPin,
  ArrowRight
} from 'lucide-react';

const FarmerRegisterPage = () => {
  const { registerFarmer } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    farmName: '',
    district: 'Guntur',
    village: '',
    acres: '',
    farmingPractice: 'ORGANIC',
    crops: '',
    idType: 'PATTADAR_PASSBOOK',
    idNumber: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await registerFarmer({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        farmDetails: {
          farmName: formData.farmName,
          district: formData.district,
          village: formData.village,
          acres: parseFloat(formData.acres) || 2.5,
          farmingPractice: formData.farmingPractice,
          crops: formData.crops.split(',').map((c) => c.trim()).filter(Boolean),
          idType: formData.idType,
          idNumber: formData.idNumber
        }
      });
      navigate('/farmer');
    } catch (err) {
      setError(err.message || 'Farmer registration failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-8">
        <div>
          <div className="flex items-center gap-2 text-agro-700 font-bold text-xs uppercase tracking-wider mb-2">
            <Sprout className="w-4 h-4" />
            <span>Kisan Verification & Onboarding</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Register as a Verified Farmer
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Join RythuConnect to set your own fair prices and sell agricultural produce directly to households across Andhra Pradesh and Telangana.
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
            <div>
              <p className="font-bold">Registration Alert</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Personal Credentials */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-2 uppercase tracking-wider">
              1. Personal Account Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name (రైతు పేరు)</label>
                <input
                  type="text"
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Ramesh Naidu"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ramesh@rythu.in"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (10 Digits)</label>
                <input
                  type="tel"
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Farm & Land Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-2 uppercase tracking-wider">
              2. Agricultural Farm & Land Holding
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Farm / Estate Name</label>
                <input
                  type="text"
                  required
                  name="farmName"
                  value={formData.farmName}
                  onChange={handleChange}
                  placeholder="Naidu Organic Farms"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
                <select
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                >
                  <option value="Guntur">Guntur</option>
                  <option value="Krishna">Krishna</option>
                  <option value="Prakasam">Prakasam</option>
                  <option value="East Godavari">East Godavari</option>
                  <option value="West Godavari">West Godavari</option>
                  <option value="Chittoor">Chittoor</option>
                  <option value="Anantapur">Anantapur</option>
                  <option value="Kurnool">Kurnool</option>
                  <option value="YSR Kadapa">YSR Kadapa</option>
                  <option value="Visakhapatnam">Visakhapatnam</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Village / Mandal</label>
                <input
                  type="text"
                  required
                  name="village"
                  value={formData.village}
                  onChange={handleChange}
                  placeholder="Tenali Rural"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Total Land (Acres)</label>
                <input
                  type="number"
                  step="0.5"
                  required
                  name="acres"
                  value={formData.acres}
                  onChange={handleChange}
                  placeholder="e.g. 4.5"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Farming Practice</label>
                <select
                  name="farmingPractice"
                  value={formData.farmingPractice}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                >
                  <option value="ORGANIC">Certified Organic (సేంద్రీయ వ్యవసాయం)</option>
                  <option value="NATURAL">ZBNF / Natural Farming (ప్రకృతి వ్యవసాయం)</option>
                  <option value="TRADITIONAL">Traditional (సాంప్రదాయ వ్యవసాయం)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Primary Crops (comma separated)</label>
                <input
                  type="text"
                  required
                  name="crops"
                  value={formData.crops}
                  onChange={handleChange}
                  placeholder="Tomatoes, Chillies, Brinjal, Paddy"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Pattadar KYC Passbook */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-slate-900 border-b border-slate-100 pb-2 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>3. Pattadar Passbook / KYC Verification</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Govt ID Type</label>
                <select
                  name="idType"
                  value={formData.idType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                >
                  <option value="PATTADAR_PASSBOOK">Pattadar Passbook (పట్టాదారు పాస్‌బుక్)</option>
                  <option value="KISAN_CREDIT_CARD">Kisan Credit Card (KCC)</option>
                  <option value="AADHAAR">Aadhaar Card (UIDAI)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Passbook / Document Number</label>
                <input
                  type="text"
                  required
                  name="idNumber"
                  value={formData.idNumber}
                  onChange={handleChange}
                  placeholder="e.g. AP-PPB-892144"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500 uppercase font-mono"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link to="/login" className="text-xs text-slate-500 hover:text-slate-800">
              Already registered? <span className="font-bold underline">Sign In here</span>
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3 bg-agro-700 hover:bg-agro-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <span>Submitting KYC Application...</span>
              ) : (
                <>
                  <span>Complete Farmer Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FarmerRegisterPage;
