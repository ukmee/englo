import React from 'react';
import { Search, FileText, Presentation, Briefcase, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const Services: React.FC = () => {
  return (
    <div className="max-w-6xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Expert Services</h1>
        <p className="text-slate-500 font-medium">Professional academic support, tailored for Algerian university standards.</p>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {[
          { id: 'proofreading', title: 'Dissertation & Methodology Proofreading', desc: 'Ensure your Mémoire (License/Master) or Doctoral Thesis meets international publication standards with rigorous methodology checks.', icon: Search },
          { id: 'cv', title: 'CV & Motivational Letter', desc: 'Applying to Sonatrach, a foreign university clinic, or a Campus France scholarship? Get a highly tailored CV that highlights your academic strengths.', icon: FileText },
          { id: 'visuals', title: 'Defense Visual Aids', desc: 'Professionally structured PowerPoint presentations and scientific posters optimized for your end-of-year jury defense (Soutenance).', icon: Presentation }
        ].map((service, i) => (
          <motion.div variants={item} key={i}>
            <Link to={`/dashboard/services/${service.id}`} className="block group h-full">
              <motion.div whileHover={{ y: -4, scale: 1.01 }} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col items-start transition-all h-full hover:border-blue-200 hover:shadow-md">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-6 group-hover:bg-slate-800 transition-colors">
                  <service.icon size={24} className="text-slate-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3 group-hover:text-slate-700 transition-colors">{service.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed flex-grow text-sm">{service.desc}</p>
                
                <span className="flex items-center gap-2 text-sm font-bold text-slate-800 group-hover:gap-3 transition-all relative">
                  Request Service <ArrowRight size={16} />
                </span>
              </motion.div>
            </Link>
          </motion.div>
        ))}

        {/* Directory Card */}
        <motion.div variants={item}>
          <Link to="/dashboard/professionals" className="block group h-full">
            <motion.div whileHover={{ y: -4, scale: 1.01 }} className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-sm flex flex-col items-start transition-all h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-slate-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
              
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center mb-6 relative z-10">
                <ShieldCheck size={24} className="text-slate-200" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-3 relative z-10">The Professionals Directory</h3>
              <p className="text-slate-100 mb-8 leading-relaxed flex-grow text-sm relative z-10">
                Need a sworn translation? Connect securely with government-authorized translators, legal experts, and academic consultants directly on the platform.
              </p>
              
              <span className="flex items-center gap-2 text-sm font-bold text-white group-hover:gap-3 transition-all relative z-10 bg-white/10 px-4 py-2 rounded-lg backdrop-blur border border-white/10">
                Browse Directory <ArrowRight size={16} />
              </span>
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};
