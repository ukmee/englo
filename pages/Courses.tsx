import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, Users, Star, Clock } from 'lucide-react';

export const Courses: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Enrolled', 'Academic Writing', 'Methodology', 'Presentation Skills'];

  const courses = [
    { id: 1, title: 'Mastering the PFE Defense', author: 'Prof. S. Benali', uni: 'Architecture School', rating: 4.8, students: 1240, duration: '4 Modules', tag: 'Presentation Skills', img: 'https://images.unsplash.com/photo-1577563908411-507e15569420?auto=format&fit=crop&q=80&w=600' },
    { id: 2, title: 'Writing Scientific Papers (IEEE Format)', author: 'Dr. H. Kaci', uni: 'National Eng. School', rating: 4.9, students: 856, duration: '6 Modules', tag: 'Academic Writing', img: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600' },
    { id: 3, title: 'Medical Case Studies in English', author: 'Prof. L. Mehdi', uni: 'Medical Faculty', rating: 4.7, students: 2100, duration: '8 Modules', tag: 'Methodology', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600' },
    { id: 4, title: 'Structuring Your Master Thesis', author: 'Dr. M. Fadel', uni: 'National University', rating: 4.6, students: 342, duration: '3 Modules', tag: 'Methodology', img: 'https://images.unsplash.com/photo-1455309036818-6440baad2b6a?auto=format&fit=crop&q=80&w=600' },
  ].filter(c => activeTab === 'All' || c.tag === activeTab || (activeTab === 'Enrolled' && c.id === 1));

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Structured Video Courses</h1>
          <p className="text-slate-500 font-medium">Taught by curated Algerian academics for the LMD curriculum.</p>
        </div>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
           {courses.map((course, i) => (
             <motion.div 
               layout
               initial={{ opacity: 0, scale: 0.9 }} 
               animate={{ opacity: 1, scale: 1 }} 
               exit={{ opacity: 0, scale: 0.9 }}
               transition={{ duration: 0.2, delay: i * 0.05 }}
               key={course.id} 
               className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col group cursor-pointer"
             >
                <div className="relative h-48 w-full overflow-hidden">
                   <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply z-10 transition-opacity group-hover:opacity-0"></div>
                   <img src={course.img} alt={course.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur text-blue-950 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
                        {course.tag}
                      </span>
                   </div>
                   <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-14 h-14 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-blue-600 shadow-lg scale-90 group-hover:scale-100 transition-transform">
                         <PlayCircle size={28} />
                      </div>
                   </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                   <h3 className="font-bold text-lg text-slate-900 mb-2 leading-tight group-hover:text-slate-700 transition-colors line-clamp-2 min-h-[3rem]">{course.title}</h3>
                   <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm font-semibold text-slate-700">{course.author}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <span className="text-xs font-bold text-slate-400 capitalize">{course.uni}</span>
                   </div>
                   
                   <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-medium text-slate-500">
                      <div className="flex items-center gap-1 text-yellow-500">
                         <Star size={14} className="fill-current" />
                         <span className="font-bold text-slate-700">{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                         <Users size={14} />
                         <span>{course.students}</span>
                      </div>
                      <div className="flex items-center gap-1">
                         <Clock size={14} />
                         <span>{course.duration}</span>
                      </div>
                   </div>
                </div>
             </motion.div>
           ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
