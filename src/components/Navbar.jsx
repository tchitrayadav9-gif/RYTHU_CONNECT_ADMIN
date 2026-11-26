import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Sprout,
  ShieldCheck,
  Package,
  ShoppingBag,
  Truck,
  ExternalLink,
  LogOut,
  User,
  CheckCircle,
  FileText
} from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, isFarmer, logout } = useAuth();
  const navigate = useNavigate();
  const customerPortalUrl = import.meta.env.VITE_CUSTOMER_PORTAL_URL || 'http://localhost:5173';

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Portal Label */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-agro-600 flex items-center justify-center text-white shadow-md shadow-agro-600/30 group-hover:scale-105 transition-transform">
                <Sprout className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black tracking-tight text-white">
                    Rythu<span className="text-agro-400">Connect</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-agro-500/20 text-agro-300 border border-agro-500/30">
                    Console
                  </span>
                </div>
                <span className="block text-[10px] font-semibold text-slate-400 -mt-0.5">
                  Farmer Hub & Platform Administration
                </span>
              </div>
            </Link>

            {/* Navigation Links for Authenticated Users */}
            {isAuthenticated && (
              <nav className="hidden md:flex items-center gap-1 pl-4 border-l border-slate-800 text-xs font-semibold">
                {isAdmin ? (
                  <>
                    <Link
                      to="/admin"
                      className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5"
                    >
                      <ShieldCheck className="w-4 h-4 text-purple-400" />
                      Admin Console
                    </Link>
                    <Link
                      to="/delivery-dispatch"
                      className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5"
                    >
                      <Truck className="w-4 h-4 text-amber-400" />
                      Delivery OTP Dispatch
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/farmer"
                      className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5"
                    >
                      <Package className="w-4 h-4 text-agro-400" />
                      Farmer Dashboard
                    </Link>
                    <Link
                      to="/delivery-dispatch"
                      className="px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5"
                    >
                      <Truck className="w-4 h-4 text-amber-400" />
                      Verify Delivery OTP
                    </Link>
                  </>
                )}
              </nav>
            )}
          </div>

          {/* Right Side: Marketplace Link & User Session */}
          <div className="flex items-center gap-3">
            {/* Direct link to Customer Marketplace */}
            <a
              href={customerPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-agro-300 bg-agro-950/80 border border-agro-700/60 rounded-xl hover:bg-agro-900 transition-colors shadow-sm"
              title="Launch Customer Marketplace Website"
            >
              <span>View Customer Marketplace</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {isAuthenticated ? (
              <div className="flex items-center gap-3 pl-3 border-l border-slate-800">
                <div className="text-right hidden sm:block">
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className="text-xs font-bold text-white truncate max-w-[130px]">
                      {user?.name || 'Administrator'}
                    </span>
                    <span
                      className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                        isAdmin
                          ? 'bg-purple-900/80 text-purple-200 border border-purple-700'
                          : 'bg-emerald-900/80 text-emerald-200 border border-emerald-700'
                      }`}
                    >
                      {isAdmin ? 'Admin' : 'Farmer'}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block truncate max-w-[150px]">
                    {user?.email}
                  </span>
                </div>

                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3 py-1.5 text-xs font-bold text-slate-200 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register-farmer"
                  className="px-3.5 py-1.5 text-xs font-bold text-white bg-agro-600 hover:bg-agro-500 rounded-xl shadow-md transition-colors"
                >
                  Farmer Onboarding
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
