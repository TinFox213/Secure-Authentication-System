import React, { useState, useEffect } from 'react';
import { Lock, User, ShieldCheck, Mail, ArrowRight, Loader2, KeyRound } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Auth({ onLogin }: { onLogin: (user: any) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      if (isLogin) {
        onLogin(data.user);
      } else {
        // Switch to login after successful registration
        setIsLogin(true);
        setError('');
        alert('Registration successful! Please log in.');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-6">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
          {isLogin ? 'User Login' : 'Create Account'}
        </h1>
        <p className="text-sm text-slate-500">
          {isLogin ? 'Access the secure administrative portal.' : 'Register a new administrative account.'}
        </p>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-red-100 border border-red-200 rounded-lg text-red-700 text-xs font-medium"
        >
          {error}
        </motion.div>
      )}

      <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 flex flex-col gap-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent box-border"
              placeholder="Username"
              required
              minLength={3}
              autoComplete="username"
            />
          </div>

          <div>
             <label className="block text-xs font-semibold text-slate-600 mb-1.5">Password</label>
             <input
               type="password"
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent box-border"
               placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;"
               required
               minLength={8}
               autoComplete={isLogin ? "current-password" : "new-password"}
             />
             <div className="h-1 bg-slate-200 rounded-full mt-2 overflow-hidden">
               <div className="h-full w-[65%] bg-green-600"></div>
             </div>
             <div className="flex justify-between items-center mt-1.5">
               <span className="font-mono text-[10px] text-slate-500">Entropy: High</span>
               <span className="font-mono text-[10px] text-slate-500">256-bit AES</span>
             </div>
          </div>

          {!isLogin && (
             <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-dashed border-slate-300">
               <span className="text-[13px] font-medium text-slate-700">2FA Hardware Key</span>
               <div className="w-9 h-5 bg-blue-600 rounded-full relative">
                 <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full"></div>
               </div>
             </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white border-0 py-3 rounded-md font-semibold text-sm cursor-pointer hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              isLogin ? 'Authorize Access' : 'Create Credentials'
            )}
          </button>

          <div className="text-center mt-4 border-t border-slate-100 pt-4">
            <button 
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-xs text-slate-500 hover:text-slate-700 transition-colors bg-transparent border-none cursor-pointer underline decoration-slate-300 underline-offset-4"
            >
              {isLogin ? "Need access? Request an account" : 'Already authorized? Return to login'}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-auto pt-6">
        <div className="bg-slate-900 text-white rounded-lg p-4 border border-slate-800">
          <div className="text-[11px] opacity-60 uppercase tracking-wider font-semibold mb-2">Compliance Note</div>
          <div className="text-xs leading-relaxed text-slate-300 text-balance">This system is monitored. Unauthorized access is prohibited under Policy 402.B.</div>
        </div>
      </div>
    </div>
  );
}
