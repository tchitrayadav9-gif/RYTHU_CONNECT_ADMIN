import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Lock,
  Mail,
  ShieldCheck,
  Sprout,
  AlertCircle,
  ArrowRight,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, password);
      if (user.role?.toUpperCase() === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/farmer');
      }
    } catch (err) {
      setError(err.message || 'Invalid email or password. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const autofillAdmin = () => {
    setEmail('tchitrayadav9@gmail.com');
    setPassword('Chitra@2516');
    setError('');
  };

  const autofillFarmer = () => {
    setEmail('farmer@rythuconnect.com');
    setPassword('Farmer@123');
    setError('');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 text-agro-400 flex items-center justify-center mx-auto shadow-md">
            <Sprout className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Farmer & Admin Portal
          </h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Authorized portal for Andhra Pradesh & Telangana farmers, aggregators, and system administrators.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-700 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@rythuconnect.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-agro-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-agro-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 transition-colors shadow-md flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In to Console</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Autofill Buttons for Testing & Demonstration */}
        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <p className="text-[11px] font-bold text-slate-500 text-center uppercase tracking-wider">
            Quick Sign-In Autofill
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={autofillAdmin}
              className="p-2.5 rounded-xl border border-purple-200 bg-purple-50/70 hover:bg-purple-100/70 text-left transition-colors"
            >
              <div className="flex items-center gap-1.5 text-purple-900 font-bold text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-purple-700" />
                <span>Admin Login</span>
              </div>
              <p className="text-[10px] text-purple-700 truncate mt-0.5">tchitrayadav9@gmail.com</p>
            </button>

            <button
              type="button"
              onClick={autofillFarmer}
              className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/70 text-left transition-colors"
            >
              <div className="flex items-center gap-1.5 text-emerald-900 font-bold text-xs">
                <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                <span>Farmer Login</span>
              </div>
              <p className="text-[10px] text-emerald-700 truncate mt-0.5">farmer@rythuconnect.com</p>
            </button>
          </div>
        </div>

        {/* Customer Notice & Farmer Registration */}
        <div className="pt-2 border-t border-slate-100 space-y-2 text-center text-xs">
          <p className="text-slate-500">
            Are you a customer wanting to buy fresh farm harvest?
          </p>
          <a
            href="http://localhost:5173"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-agro-700 hover:underline"
          >
            <span>Go to Customer Marketplace Website (Google Login)</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          <div className="pt-2">
            <Link
              to="/register-farmer"
              className="text-slate-600 hover:text-slate-900 font-semibold"
            >
              New farmer? <span className="text-agro-700 underline font-bold">Register with Pattadar Passbook</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
