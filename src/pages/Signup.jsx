import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, User, Eye, EyeOff, Award } from 'lucide-react';

const Signup = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error } = await signUp(email, password, name);
      if (error) {
        setError(error.message);
      } else {
        setSuccess(true);
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12 bg-carbon-950 animate-fade-in">
      <div className="glass-panel max-w-md w-full p-8 rounded-3xl border border-carbon-800 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-neon-green/10 border border-neon-green/30 rounded-2xl flex items-center justify-center mx-auto">
            <Award className="w-7 h-7 text-neon-green" />
          </div>
          <h1 className="text-2xl font-black text-white uppercase tracking-wider">Sign Up</h1>
          <p className="text-slate-400 text-sm">Join the Nitro RC racing community</p>
        </div>

        {error && (
          <div className="text-xs text-nitro-red bg-nitro-red/10 border border-nitro-red/20 p-3 rounded-xl font-bold">
            {error}
          </div>
        )}

        {success && (
          <div className="text-xs text-neon-green bg-neon-green/10 border border-neon-green/20 p-3 rounded-xl font-bold">
            Registration successful! Please check your email or log in.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Mercer"
                required
                className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 pl-11 text-sm outline-none transition-all"
              />
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="driver@nitrorc.com"
                required
                className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 pl-11 text-sm outline-none transition-all"
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choose a strong password"
                required
                minLength={6}
                className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 pl-11 pr-12 text-sm outline-none transition-all"
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full py-3.5 bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 font-black rounded-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-neon-cyan/20 disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-carbon-950 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <Award className="w-4 h-4" /> Sign Up
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-neon-cyan font-bold hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
