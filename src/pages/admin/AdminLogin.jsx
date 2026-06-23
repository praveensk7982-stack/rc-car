import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

const AdminLogin = () => {
  const { login, isAdmin } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const from = location.state?.from || '/admin';

  useEffect(() => {
    if (isAdmin) {
      navigate(from, { replace: true });
    }
  }, [isAdmin, from, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-carbon-950 flex items-center justify-center px-6 py-12">
      <div className="glass-panel max-w-md w-full p-8 rounded-3xl border border-carbon-800 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-neon-cyan/10 border border-neon-cyan/30 rounded-2xl flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7 text-neon-cyan" />
          </div>
          <h1 className="text-2xl font-black text-white">Admin Login</h1>
          <p className="text-slate-400 text-sm">Access the Nitro RC management panel</p>
        </div>

        {error && (
          <div className="text-xs text-nitro-red bg-nitro-red/10 border border-nitro-red/20 p-3 rounded-xl font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@nitrorc.com"
              required
              className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none transition-all"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 pr-12 text-sm outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 font-black rounded-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" /> Sign In
          </button>
        </form>

        <p className="text-[10px] text-slate-500 text-center">
          Demo: admin@nitrorc.com / nitro2026
        </p>

        <button
          onClick={() => navigate('/')}
          className="w-full text-xs text-slate-400 hover:text-neon-cyan transition-colors"
        >
          ← Back to Store
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
