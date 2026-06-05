import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../components/Layout';
import { Eye, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const TeacherLogin: React.FC<{ onLogin: (role: 'student' | 'teacher') => void }> = ({ onLogin }) => {
  const [showPwd, setShowPwd] = useState(false);

  return (
    <AuthLayout
      leftContent={
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold text-blue-100 uppercase tracking-wider mb-8 w-max">
            Teacher Portal
          </div>
          <h1 className="text-4xl lg:text-5xl font-display font-medium leading-[1.1] mb-6">
            Empower the next generation of academic excellence.
          </h1>
          <p className="text-lg text-blue-200 font-light lg:text-xl">
            Manage your courses, review submissions, and guide your students.
          </p>
        </motion.div>
      }
    >
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="w-full">
        <h2 className="text-3xl font-display font-bold text-blue-950 mb-2">Teacher Sign In</h2>
        <p className="text-slate-500 mb-8">Access your professional dashboard</p>

        <button 
          onClick={() => onLogin('teacher')}
          className="mb-8 px-4 py-1.5 bg-blue-50/50 border border-blue-100 rounded text-xs font-semibold text-slate-700 flex items-center gap-2 hover:bg-blue-50 transition-colors"
        >
          <Edit2 size={14} className="text-emerald-600" /> Use Demo Teacher
        </button>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin('teacher'); }}>
          <div>
            <label className="block text-sm font-semibold text-blue-950 mb-2">Professional Email</label>
            <input 
              type="email" 
              placeholder="teacher@univ-alger.dz"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white transition-all text-blue-950"
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-semibold text-blue-950">Password</label>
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

        <div className="mt-12 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-500 mb-4">
            Access is provided exclusively by EngloBridge administration.
          </p>
          <p className="text-sm text-slate-500">
            Forgot your credentials? <Link to="#" className="font-bold text-blue-950 border-b border-blue-900 pb-0.5 hover:text-blue-700 transition-colors">Contact Admin</Link>
          </p>
        </div>
      </motion.div>
    </AuthLayout>
  );
};
