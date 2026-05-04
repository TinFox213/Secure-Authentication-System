import React from 'react';
import { Shield, LogOut, Key, CheckCircle, Smartphone } from 'lucide-react';

export default function Dashboard({ user, onLogout }: { user: any, onLogout: () => void }) {
  
  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      onLogout();
    } catch (err) {
      console.error('Failed to logout', err);
    }
  };

  return (
    <div className="w-full max-w-5xl p-6 bg-slate-50/50 min-h-[500px] border border-slate-200/60 rounded-2xl shadow-sm mt-8 mb-auto">
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center text-green-700">
            <Shield className="w-4 h-4" />
          </div>
          <h1 className="text-[18px] font-extrabold text-slate-900 tracking-tight">SECURE DASHBOARD</h1>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 rounded border border-slate-300 transition-colors text-xs font-semibold cursor-pointer shadow-sm"
        >
          <LogOut className="w-3 h-3" />
          <span>SIGN OUT</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Profile Card */}
        <div className="col-span-1 md:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <h2 className="text-[13px] font-bold text-slate-500 uppercase tracking-wide mb-4">Account Profile</h2>
          <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-slate-100">
            <div className="w-14 h-14 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 text-2xl font-bold uppercase border border-indigo-100 shadow-sm">
              {user?.username?.charAt(0) || 'U'}
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900 mb-1">{user?.username}</p>
              <div className="inline-flex items-center space-x-1.5 bg-green-50 text-green-800 px-2 py-1 rounded border border-green-100 text-[11px] font-semibold tracking-wide">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                <span>SESSION ACTIVE</span>
              </div>
            </div>
          </div>
          
          <div className="">
            <h3 className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider">Security Features Active</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <li className="flex items-start space-x-3 text-[13px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <Shield className="w-4 h-4 text-blue-600 mt-0.5" />
                <span className="font-medium">Bcrypt Password Hashing</span>
              </li>
              <li className="flex items-start space-x-3 text-[13px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <Key className="w-4 h-4 text-blue-600 mt-0.5" />
                <span className="font-medium">HttpOnly JWT Sessions</span>
              </li>
              <li className="flex items-start space-x-3 text-[13px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200 sm:col-span-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                <span className="font-medium">SQL Injection Protection (Parameterized Queries)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2FA Card - Placeholder */}
        <div className="col-span-1 bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col">
          <h2 className="text-[13px] font-bold text-slate-500 uppercase tracking-wide mb-4">Two-Factor Auth</h2>
          <div className="flex-grow flex flex-col items-center justify-center text-center py-6">
            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4 border border-slate-200 shadow-sm text-slate-600">
              <Smartphone className="w-6 h-6" />
            </div>
            <p className="text-xs text-slate-500 mb-6 font-medium px-2 leading-relaxed">
              Add an extra layer of security to your account using an authenticator app.
            </p>
            <button className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded cursor-pointer text-xs font-bold border border-blue-600 transition-colors shadow-sm">
              SETUP 2FA
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
