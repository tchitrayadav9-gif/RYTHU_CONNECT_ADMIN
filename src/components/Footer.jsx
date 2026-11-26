import React from 'react';
import { Sprout, ExternalLink, ShieldCheck, Database, FileSpreadsheet } from 'lucide-react';

const Footer = () => {
  const customerPortalUrl = import.meta.env.VITE_CUSTOMER_PORTAL_URL || 'http://localhost:5173';

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10 mt-auto text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-agro-700 flex items-center justify-center text-white">
              <Sprout className="w-4 h-4" />
            </div>
            <span className="font-bold text-white text-sm">
              RythuConnect <span className="text-agro-400">Administration & Farmer Operations</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a
              href={customerPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-agro-300 flex items-center gap-1 transition-colors"
            >
              <span>Customer Marketplace (Port 5173)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="http://localhost:5000/api/v1/health"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-agro-300 flex items-center gap-1 transition-colors"
            >
              <Database className="w-3 h-3 text-emerald-400" />
              <span>Backend API Health (Port 5000)</span>
            </a>
            <a
              href="http://localhost:5000/api/v1/streams/sales-csv"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-agro-300 flex items-center gap-1 transition-colors"
            >
              <FileSpreadsheet className="w-3 h-3 text-amber-400" />
              <span>Live CSV Sales Stream</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <p>© 2026 RythuConnect – Decentralized AgriTech Marketplace Platform. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-agro-500" />
            <span>Role-Based Access Control (RBAC) & Pattadar Passbook KYC Verification</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
