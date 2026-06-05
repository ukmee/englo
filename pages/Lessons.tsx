import React, { useState } from 'react';
import { Search, BookOpen, Quote, Headphones, Play, Download, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Lessons: React.FC = () => {
  const [activeSem, setActiveSem] = useState('S1 (Master)');
  const [activeCat, setActiveCat] = useState('All');

  const lessons = [
    { id: 1, sem: 'S1 (Master)', cat: 'Reading', title: 'Understanding Structural Eurocodes in English', duration: '20 min read', type: 'PDF' },
    { id: 2, sem: 'S1 (Master)', cat: 'Templates', title: 'MESRS Standard Master Thesis (PFE) Cover Page', duration: 'Template', type: 'Word' },
    { id: 3, sem: 'S1 (Master)', cat: 'Reading', title: 'Sonatrach English CV Layout - Engineer Level', duration: 'Template', type: 'PDF' },
    { id: 4, sem: 'S1 (Master)', cat: 'Audio', title: 'Pronouncing Algerian Laboratory Terminology', duration: '12 min', type: 'MP3' },
    { id: 5, sem: 'S2 (Master)', cat: 'Vocabulary', title: 'Fluid Mechanics Glossary', duration: '10 min', type: 'List' },
  ].filter(l => l.sem === activeSem && (activeCat === 'All' || l.cat === activeCat));

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl flex flex-col lg:flex-row gap-8 lg:gap-12">
      {/* Sidebar Filters */}
      <div className="w-full lg:w-72 shrink-0">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm sticky top-4">
           <div className="mb-8">
              <h4 className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-4">Master Cycle (Civil Engineering)</h4>
              <div className="flex flex-col gap-2">
                 {['S1 (Master)', 'S2 (Master)', 'S3 (Master) - PFE Prep'].map(sem => (
                    <button 
                      key={sem} 
                      onClick={() => setActiveSem(sem)}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-colors flex items-center justify-between border ${activeSem === sem ? 'bg-slate-900 border-slate-900 text-white shadow-md' : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100'}`}
                    >
                      {sem}
                      {activeSem === sem && <div className="w-2 h-2 rounded-full bg-slate-400" />}
                    </button>
                 ))}
              </div>
           </div>
           
           <hr className="border-slate-100 mb-8" />
           
           <div>
              <h4 className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-4">Resource Type</h4>
              <div className="space-y-2">
                 {[
                   { name: 'All', icon: Search },
                   { name: 'Reading', icon: BookOpen },
                   { name: 'Vocabulary', icon: Quote },
                   { name: 'Audio', icon: Headphones },
                   { name: 'Templates', icon: Download }
                 ].map(cat => (
                    <button 
                      key={cat.name} 
                      onClick={() => setActiveCat(cat.name)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-colors text-sm font-semibold ${activeCat === cat.name ? 'border-slate-800 bg-slate-100 text-slate-900' : 'border-transparent text-slate-600 hover:bg-slate-50'}`}
                    >
                       <cat.icon size={18} className={activeCat === cat.name ? 'text-slate-800' : 'text-slate-400'} />
                       {cat.name}
                    </button>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
         <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Technical English Materials</h1>
              <p className="text-slate-500 font-medium">{activeSem} - English for Civil Engineering</p>
            </div>
            
            <div className="relative w-full sm:w-72">
               <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
               <input 
                 type="text" 
                 placeholder="Search e.g. 'Thermodynamics'..." 
                 className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all font-medium"
               />
            </div>
         </div>

         <div className="space-y-4">
            <AnimatePresence mode="popLayout">
               {lessons.length > 0 ? lessons.map((lesson, i) => (
                  <motion.div 
                     layout
                     initial={{ opacity: 0, scale: 0.95 }} 
                     animate={{ opacity: 1, scale: 1 }} 
                     exit={{ opacity: 0, scale: 0.95 }}
                     transition={{ duration: 0.2, delay: i * 0.05 }}
                     key={lesson.id} 
                     className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:shadow-md hover:border-blue-200 transition-all group cursor-pointer"
                  >
                     <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${
                           lesson.cat === 'Audio' ? 'bg-purple-50 border-purple-100 text-purple-600' : 
                           lesson.cat === 'Vocabulary' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 
                           'bg-blue-50 border-blue-100 text-blue-600'
                        }`}>
                           {lesson.cat === 'Audio' ? <Headphones size={20} /> : lesson.cat === 'Vocabulary' ? <Quote size={20} /> : lesson.cat === 'Templates' ? <Download size={20} /> : <BookOpen size={20} />}
                        </div>
                        <div>
                           <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{lesson.cat}</span>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded">{lesson.type}</span>
                           </div>
                           <h3 className="font-bold text-lg text-slate-900 group-hover:text-slate-700 transition-colors">{lesson.title}</h3>
                           <p className="text-sm text-slate-500 font-medium flex items-center gap-1 mt-1">
                              <Clock size={14} /> {lesson.duration}
                           </p>
                        </div>
                     </div>
                     
                     <div className="flex items-center gap-2 w-full sm:w-auto">
                         {lesson.cat === 'Audio' ? (
                           <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition-colors shadow-sm">
                             <Play size={16} /> Listen
                           </button>
                        ) : (
                           <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-900 rounded-lg font-bold text-sm hover:bg-slate-50 transition-colors">
                             <BookOpen size={16} /> Read
                           </button>
                        )}
                        {lesson.type === 'PDF' && (
                           <button className="px-3 py-3 border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors">
                              <Download size={18} />
                           </button>
                        )}
                     </div>
                  </motion.div>
               )) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full py-24 bg-white border border-slate-200 border-dashed rounded-2xl flex flex-col items-center justify-center text-center">
                     <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                        <Search size={24} className="text-slate-400" />
                     </div>
                     <h3 className="text-lg font-bold text-slate-900 mb-1">No materials found</h3>
                     <p className="text-slate-500">Check back later or change your filters.</p>
                  </motion.div>
               )}
            </AnimatePresence>
         </div>
      </div>
    </motion.div>
  );
};
