import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/Layout';
import { Eye, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Login: React.FC<{ onLogin: (role: 'student' | 'teacher') => void }> = ({ onLogin }) => {
  const [showPwd, setShowPwd] = useState(false);

  return (
    <AuthLayout
      leftContent={
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl lg:text-5xl font-display font-medium leading-[1.1] mb-6">
            Welcome back to your academic atelier.
          </h1>
          <p className="text-lg text-blue-200 font-light lg:text-xl">
            Pick up right where you left off.
          </p>
        </motion.div>
      }
    >
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="w-full">
        <h2 className="text-3xl font-display font-bold text-blue-950 mb-2">Sign In</h2>
        <p className="text-slate-500 mb-8">Access your learning portal</p>

        <button 
          onClick={() => onLogin('student')}
          className="mb-8 px-4 py-1.5 bg-blue-50/50 border border-blue-100 rounded text-xs font-semibold text-slate-700 flex items-center gap-2 hover:bg-blue-50 transition-colors"
        >
          <Edit2 size={14} className="text-emerald-600" /> Use Demo Learner
        </button>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin('student'); }}>
          <div>
            <label className="block text-sm font-semibold text-blue-950 mb-2">Username or Email</label>
            <input 
              type="text" 
              placeholder="student@university.dz"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all text-blue-950"
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-semibold text-blue-950">Password</label>
              <Link to="#" className="text-xs text-slate-500 hover:text-blue-900">Forgot Password?</Link>
            </div>
            <div className="relative">
              <input 
                type={showPwd ? "text" : "password"} 
                defaultValue="password123"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all text-blue-950"
              />
              <button 
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <Eye size={18} />
              </button>
            </div>
          </div>

          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors mt-2 shadow-lg shadow-slate-900/10">
            Sign In
          </motion.button>
        </form>

        <div className="flex items-center my-8">
          <div className="flex-1 h-px bg-slate-100"></div>
          <span className="px-4 text-xs font-medium text-slate-400 uppercase tracking-wider">OR</span>
          <div className="flex-1 h-px bg-slate-100"></div>
        </div>

        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-4 bg-white border border-slate-200 text-slate-700 rounded font-medium flex items-center justify-center gap-3 hover:bg-slate-50 transition-colors">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </motion.button>

        <p className="text-center text-sm text-slate-500 mt-8">
          Don't have an account? <Link to="/auth/register" className="font-bold text-blue-950 border-b border-blue-900 pb-0.5 hover:text-blue-700 transition-colors">Sign Up</Link>
        </p>
      </motion.div>
    </AuthLayout>
  );
};
