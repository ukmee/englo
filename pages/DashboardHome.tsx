import React from 'react';
import { Wrench, BookOpen, GraduationCap, MessageSquare, ArrowRight, TrendingUp, Clock, Calendar } from 'lucide-react';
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

export const DashboardHome: React.FC = () => {
  return (
    <div className="max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-display font-bold text-slate-900">Welcome back, Yacine</h1>
            <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold uppercase tracking-wider">Level: Master 1</span>
          </div>
          <p className="text-slate-500 text-lg">National University - Faculty of Engineering</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex bg-white rounded-xl border border-slate-200 p-2 shadow-sm shrink-0">
           <div className="px-4 py-2 flex flex-col items-center">
             <span className="text-2xl font-bold font-display text-slate-900 leading-none">12</span>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Modules</span>
           </div>
        </motion.div>
      </div>

      {/* Up Next & Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
         <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-500 rounded-full mix-blend-screen filter blur-3xl opacity-20"></div>
            
            <div>
               <div className="flex items-center gap-2 text-slate-200 text-sm font-bold uppercase tracking-widest mb-4">
                  <Clock size={16} /> Upcoming Class
               </div>
               <h3 className="text-3xl font-display font-medium mb-2 pr-20">Technical English for Civil Engineers</h3>
               <p className="text-slate-100 text-lg">Module: Structural Dynamics • Prof. M. Haddad</p>
            </div>
            
            <div className="flex items-center justify-between mt-12 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
               <div className="flex items-center gap-4 text-sm font-medium">
                  <span className="flex items-center gap-2"><Calendar size={16} /> Tuesday, 10:30 AM</span>
                  <span className="w-1 h-1 bg-white/50 rounded-full hidden sm:block"></span>
                  <span className="hidden sm:inline">Amphi B, Bloc Génie Civil</span>
               </div>
               <button className="px-4 py-2 bg-white text-slate-900 rounded-lg text-sm font-bold hover:bg-slate-50 transition-colors shadow-sm">
                  Join Virtual Room
               </button>
            </div>
         </div>
         
         <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-display font-bold text-slate-900 mb-6 flex items-center justify-between">
               Announcements
               <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            </h3>
            
            <div className="space-y-4 flex-grow">
               <div className="border-l-2 border-slate-500 pl-4 py-1">
                  <p className="text-xs font-bold text-slate-600 mb-1">Today</p>
                  <p className="text-sm font-medium text-slate-800">New Template: Official MESRS 'Page de Garde Mémoire' is now available.</p>
               </div>
               <div className="border-l-2 border-slate-200 pl-4 py-1">
                  <p className="text-xs font-bold text-slate-400 mb-1">Yesterday</p>
                  <p className="text-sm text-slate-600">Your "Soutenance Master 2" translation request is complete and verified.</p>
               </div>
               <div className="border-l-2 border-slate-200 pl-4 py-1">
                  <p className="text-xs font-bold text-slate-400 mb-1">Oct 12</p>
                  <p className="text-sm text-slate-600">Added exhaustive 'Sonatrach Internship' CV and Motivational Letter templates.</p>
               </div>
            </div>
            
            <Link to="#" className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-6">
               View all <ArrowRight size={14} />
            </Link>
         </div>
      </motion.div>

      <div className="mb-6">
        <h2 className="text-xl font-display font-bold text-slate-900">Quick Access</h2>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'My Services', desc: 'Active translation & proofreading requests', icon: Wrench, link: '/dashboard/services', color: 'bg-emerald-50 text-emerald-700 border-emerald-100', hover: 'hover:border-emerald-300' },
          { title: 'University Library', desc: 'Civil Engineering ESP PDFs & Audio', icon: BookOpen, link: '/dashboard/lessons', color: 'bg-blue-50 text-blue-700 border-blue-100', hover: 'hover:border-blue-300' },
          { title: 'My Courses', desc: 'Current active module enrollments', icon: GraduationCap, link: '/dashboard/courses', color: 'bg-indigo-50 text-indigo-700 border-indigo-100', hover: 'hover:border-indigo-300' },
          { title: 'Faculty Chat', desc: 'Discussions with Master 1 peers', icon: MessageSquare, link: '/dashboard/chat', color: 'bg-purple-50 text-purple-700 border-purple-100', hover: 'hover:border-purple-300' }
        ].map((card, i) => (
          <motion.div variants={item} key={i}>
            <Link to={card.link} className="block group h-full">
              <motion.div whileHover={{ y: -4, scale: 1.02 }} className={`bg-white rounded-xl p-6 border shadow-sm flex flex-col transition-all h-full ${card.hover} border-slate-200`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 border ${card.color}`}>
                  <card.icon size={20} />
                </div>
                <h3 className="font-bold text-blue-950 mb-2 group-hover:text-blue-700 transition-colors">{card.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">{card.desc}</p>
                
                <span className="flex items-center gap-2 text-xs font-bold text-slate-400 group-hover:text-blue-600 transition-all uppercase tracking-wider">
                  Open <ArrowRight size={14} />
                </span>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
