import React from 'react';
import { DashboardLayout } from '../components/Layout';
import { motion } from 'framer-motion';

export const TeacherDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  return (
    <DashboardLayout userRole="teacher" onLogout={onLogout}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl">
        <h1 className="text-3xl font-display font-bold text-blue-950 mb-2">Teacher Dashboard</h1>
        <p className="text-slate-500 mb-8">Manage your classes and students.</p>
        <div className="w-full py-24 bg-slate-50 border border-slate-200 border-dashed rounded-2xl flex flex-col items-center justify-center text-center text-slate-400">
           Welcome to the teacher portal. Features coming soon.
        </div>
      </motion.div>
    </DashboardLayout>
  );
};
