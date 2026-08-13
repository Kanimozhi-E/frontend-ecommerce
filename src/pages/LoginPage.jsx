import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Lock, Mail, ArrowRight, UserCheck, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const LoginPage = () => {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login({ email, password });
      addToast('Welcome back! Login successful.', 'success');
      navigate('/');
    } catch (err) {
      setError(err.message);
      addToast(err.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setLoading(true);
    try {
      await login({ email: demoEmail, password: demoPass });
      addToast(`Logged in as ${demoEmail.includes('admin') ? 'Administrator' : 'Demo Customer'}`, 'success');
      navigate(demoEmail.includes('admin') ? '/admin' : '/');
    } catch (err) {
      setError(err.message);
      addToast(err.message || 'Demo login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6 shadow-xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white mx-auto shadow-md shadow-blue-500/20">
            <Sparkles size={24} />
          </div>
          <h1 className="text-2xl font-black text-slate-900">Welcome Back</h1>
          <p className="text-xs text-slate-500">Sign in to access your Nebula Prime account</p>
        </div>

        {/* Demo Quick Logins */}
        <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
          <p className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">⚡ One-Click Demo Accounts</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleQuickDemo('customer@example.com', 'password123')}
              className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-800 font-bold rounded-xl flex items-center justify-center gap-1 border border-slate-200 shadow-xs"
            >
              <UserCheck size={14} className="text-blue-600" /> Customer
            </button>
            <button
              onClick={() => handleQuickDemo('admin@example.com', 'admin123')}
              className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-800 font-bold rounded-xl flex items-center justify-center gap-1 border border-slate-200 shadow-xs"
            >
              <ShieldCheck size={14} className="text-indigo-600" /> Admin
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label htmlFor="login-email" className="text-slate-700 font-bold block mb-1">Email Address</label>
            <div className="relative">
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="customer@example.com"
                className="w-full bg-slate-50 text-slate-900 rounded-xl pl-9 pr-3 py-3 border border-slate-200 focus:outline-none focus:border-blue-600"
                required
              />
              <Mail size={16} className="absolute left-3 top-3.5 text-slate-400" />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="text-slate-700 font-bold block mb-1">Password</label>
            <div className="relative">
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 text-slate-900 rounded-xl pl-9 pr-3 py-3 border border-slate-200 focus:outline-none focus:border-blue-600"
                required
              />
              <Lock size={16} className="absolute left-3 top-3.5 text-slate-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all"
          >
            <span>{loading ? 'Signing In...' : 'Log In'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center text-xs text-slate-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 font-bold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};
