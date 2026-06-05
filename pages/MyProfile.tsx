import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit3, CheckCircle2, FileText, ChevronRight } from 'lucide-react';

export const MyProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl">
       {/* Banner & Avatar */}
       <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden mb-8 shadow-sm">
          <div className="h-56 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 w-full relative">
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          </div>
          
          <div className="px-8 pb-10 relative flex flex-col md:flex-row md:items-end justify-between gap-6">
             <div className="flex flex-col items-center md:items-end gap-6 -mt-20 relative z-10 text-center md:text-left md:flex-row md:-mt-16">
                <div className="w-36 h-36 rounded-full bg-white border-[6px] border-white flex items-center justify-center font-display font-bold text-5xl text-slate-900 shadow-xl overflow-hidden shrink-0 relative group cursor-pointer">
                   <img src="https://images.unsplash.com/photo-1544168190-79c154270085?w=500&auto=format&fit=crop&q=60" alt="Yacine" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Edit3 className="text-white" />
                   </div>
                </div>
                <div className="mb-2">
                   <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
                      <h1 className="text-4xl font-display font-bold text-slate-900">Yacine Medjek</h1>
                      <span className="px-3 py-1 bg-emerald-50 border border-emerald-100 text-[10px] font-bold text-emerald-700 uppercase tracking-wider rounded flex items-center gap-1">
                        <CheckCircle2 size={12}/> Verified Student
                      </span>
                   </div>
                   <p className="text-slate-500 flex justify-center md:justify-start gap-2 text-sm font-medium items-center">
                      y.medjek@etu.usthb.dz
                   </p>
                </div>
             </div>
             
             <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 rounded-xl font-bold transition-colors w-full md:w-auto shadow-sm">
               Edit Profile
             </motion.button>
          </div>
       </div>

       {/* Tabs */}
       <div className="flex gap-4 border-b border-slate-200 mb-8 overflow-x-auto scrollbar-hide">
          {['Overview', 'My Documents', 'Progress', 'Security'].map(tab => (
             <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-2 font-bold text-sm whitespace-nowrap transition-colors relative ${activeTab === tab ? 'text-blue-950' : 'text-slate-400 hover:text-slate-600'}`}
             >
                {tab}
                {activeTab === tab && <motion.div layoutId="profile-tab" className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-blue-950" />}
             </button>
          ))}
       </div>

       {/* Tab Content */}
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {activeTab === 'Overview' && (
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="lg:col-span-2 space-y-6">
                  {/* Academic Identity */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                     <h3 className="text-xl font-display font-bold text-blue-950 mb-6 flex items-center gap-2">
                        <span className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center text-blue-700">🎓</span> 
                        Academic Identity
                     </h3>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8 border-b border-slate-100 pb-8">
                        <div>
                           <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">University / Faculty</label>
                           <p className="font-bold text-slate-900 text-lg">National University</p>
                           <p className="text-slate-500 font-medium">Faculty of Civil Engineering</p>
                        </div>
                        <div>
                           <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Current Degree Level</label>
                           <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-lg text-blue-800 font-bold">
                              Master 1
                           </div>
                        </div>
                     </div>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                           <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Declared Major / Specialization</label>
                           <p className="font-bold text-slate-700">Structural Dynamics & Earthquake Engineering</p>
                        </div>
                        <div>
                           <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Expected Graduation</label>
                           <p className="font-bold text-slate-700">June 2025</p>
                        </div>
                     </div>
                  </div>

                  {/* Contact Info */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                     <h3 className="text-xl font-display font-bold text-blue-950 mb-6 flex items-center gap-2">
                        <span className="w-8 h-8 rounded bg-emerald-50 flex items-center justify-center text-emerald-700">📍</span> 
                        Personal Details
                     </h3>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                           <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Phone Number</label>
                           <p className="font-bold text-slate-700">+213 5 55 12 34 56</p>
                        </div>
                        <div>
                           <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Location</label>
                           <p className="font-bold text-slate-700">Algiers, Bab Ezzouar Campus</p>
                        </div>
                     </div>
                  </div>
               </motion.div>
            )}
            
            {activeTab === 'My Documents' && (
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="lg:col-span-2 space-y-6">
                 <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                      <FileText size={32} className="text-slate-300" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-blue-950 mb-2">No documents yet</h3>
                    <p className="text-slate-500 max-w-sm mb-6">Files you upload for proofreading or services will appear here.</p>
                    <button className="px-6 py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-colors">Upload Document</button>
                 </div>
               </motion.div>
            )}
            
            {(activeTab === 'Progress' || activeTab === 'Security') && (
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="lg:col-span-2">
                 <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm h-64 flex items-center justify-center text-slate-400 font-medium">
                    This section is currently under construction.
                 </div>
               </motion.div>
            )}
          </AnimatePresence>

          {/* Right Sidebar Status */}
          <div className="lg:col-span-1 space-y-6">
             <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-slate-700 rounded-full blur-2xl opacity-50"></div>
                
                <h3 className="text-lg font-bold mb-1 relative z-10">Premium Plan</h3>
                <p className="text-slate-300 text-sm mb-6 relative z-10">Institutional Access (University Level)</p>
                
                <div className="space-y-3 relative z-10 border-t border-white/10 pt-6">
                   <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-100 flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-400"/> Full Library</span>
                   </div>
                   <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-100 flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-400"/> Video Courses</span>
                   </div>
                   <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-100 flex items-center gap-2"><CheckCircle2 size={14} className="text-slate-500"/> Advanced Proofreading</span>
                   </div>
                </div>
                
                <button className="w-full py-3 mt-8 bg-white/10 hover:bg-white/20 transition-colors rounded-xl font-bold text-sm border border-white/10">
                   Upgrade Plan
                </button>
             </div>
             
             <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex items-center justify-between cursor-pointer hover:border-blue-200 transition-colors group">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">⚙️</div>
                   <div className="font-bold text-blue-950">Preferences</div>
                </div>
                <ChevronRight size={18} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
             </div>
          </div>
       </div>
    </motion.div>
  );
};
