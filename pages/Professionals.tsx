import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, Phone, Star, ShieldCheck } from 'lucide-react';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 }
};

export const Professionals: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Sworn Translation', 'Legal Counsel', 'Academic Review', 'Medical Writing'];

  const pros = [
    { name: 'Dr. Amina Khaled', pic: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150', role: 'Sworn Translation', cert: 'Traducteur Assermenté', langs: ['AR', 'EN', 'FR'], location: 'Algiers', desc: 'Specialized in translating legal deeds, medical reports, and academic transcripts for international equivalency.', rating: 4.9, reviews: 142 },
    { name: 'Maitre H. Tarek', pic: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150', role: 'Legal Counsel', cert: 'Legal Bar', langs: ['AR', 'EN'], location: 'Oran', desc: 'Providing legal review and drafting for students setting up startups or looking to patent university research projects.', rating: 4.7, reviews: 56 },
    { name: 'Prof. Y. Merzoug', pic: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', role: 'Academic Review', cert: 'Professor', langs: ['AR', 'EN'], location: 'Algiers', desc: 'Expert methodological review for Master 2 and PhD theses in exact sciences and technology, ensuring IEEE standards.', rating: 5.0, reviews: 310 },
    { name: 'Dr. S. Bennacer', pic: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150', role: 'Medical Writing', cert: 'Senior Physician', langs: ['AR', 'EN', 'FR'], location: 'Constantine', desc: 'Guiding resident doctors and medical students in writing their case reports for publication in international English journals.', rating: 4.8, reviews: 89 }
  ].filter(p => activeTab === 'All' || p.role === activeTab);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl">
      <div className="mb-10">
        <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">The Professionals Directory</h1>
        <p className="text-slate-500 font-medium">Verify credentials and connect directly with government-authorized experts.</p>
      </div>

      <div className="flex gap-3 mb-10 overflow-x-auto pb-2 scrollbar-hide py-1">
        {tabs.map(tab => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all border ${activeTab === tab ? 'bg-slate-900 border-slate-900 text-white shadow-md translate-y-[-2px]' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-slate-300'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {pros.map((pro, i) => (
             <motion.div 
               layout
               initial={{ opacity: 0, scale: 0.95 }} 
               animate={{ opacity: 1, scale: 1 }} 
               exit={{ opacity: 0, scale: 0.95 }}
               transition={{ duration: 0.2 }}
               key={pro.name} 
               className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-lg hover:border-blue-200 transition-all group"
             >
                <div>
                   <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                         <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center font-display font-bold text-2xl text-blue-800 shadow-sm shrink-0 overflow-hidden">
                            <img src={pro.pic} alt={pro.name} className="w-full h-full object-cover" />
                         </div>
                         <div>
                            <h3 className="font-display font-bold text-xl text-slate-900 mb-1">{pro.name}</h3>
                            <div className="flex items-center gap-2">
                               <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-100 rounded text-[10px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1"><ShieldCheck size={12}/> Verified</span>
                               <span className="text-xs font-bold text-slate-500 truncate max-w-[200px]">{pro.cert}</span>
                            </div>
                         </div>
                      </div>
                      
                      <div className="flex flex-col items-end shrink-0">
                         <div className="flex items-center gap-1 text-sm font-bold text-slate-700 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                           <Star size={14} className="text-yellow-400 fill-current"/> {pro.rating}
                         </div>
                         <span className="text-[10px] text-slate-400 font-semibold mt-1">({pro.reviews} reviews)</span>
                      </div>
                   </div>
                   
                   <p className="text-slate-600 text-sm leading-relaxed mb-6 font-medium">
                      {pro.desc}
                   </p>
                </div>
                
                <div className="pt-6 border-t border-slate-100 mt-2">
                   <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-2">
                        {pro.langs.map(l => (
                           <span key={l} className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">{l}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-slate-500">
                         <MapPin size={16} className="text-slate-700" /> {pro.location}, DZ
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-3 w-full">
                      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1 py-3.5 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors shadow-sm">
                         <Mail size={16} /> Contact Professional
                      </motion.button>
                      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-5 py-3.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors">
                         <Phone size={18} />
                      </motion.button>
                   </div>
                </div>
             </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
