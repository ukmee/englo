import React from 'react';
import { ArrowRight, Target, BookOpen, Medal, Search, FileText, Presentation, Briefcase, GraduationCap, Users, Sparkles, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const yPos = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div className="flex flex-col w-full bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col-reverse lg:flex-row items-center gap-16 min-h-[90vh]">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-slate-50 to-white -z-10 rounded-br-[100px]"></div>

        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="w-full lg:w-1/2 flex flex-col items-start gap-8 relative z-10"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-full shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-slate-700"></span>
            <span className="text-xs font-bold tracking-wide text-slate-700 uppercase">The #1 ESP Platform in Algeria</span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl lg:text-[5.5rem] font-display font-bold text-slate-900 leading-[1.05] tracking-tight">
            Master <span className="italic text-slate-700">English</span> <br /> 
            for your <span className="relative inline-block mt-2">
              Discipline.
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-slate-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5 L 100 10 L 0 10 Z" fill="currentColor"/>
              </svg>
            </span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-lg font-medium">
            Tailored learning paths for Algerian university students aiming to excel in specialized fields like Engineering, Medicine, and Law. Elevate your academic language skills.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto mt-4">
            <Link to="/auth/login" className="w-full sm:w-auto">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto bg-slate-900 text-white font-medium px-8 py-4 rounded-xl hover:bg-slate-800 transition-colors text-center shadow-md shadow-slate-900/10 flex items-center justify-center gap-2">
                Start Learning <ArrowRight size={18} />
              </motion.button>
            </Link>
            <Link to="/teacher-login" className="w-full sm:w-auto">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 font-medium px-8 py-4 rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-colors text-center shadow-sm">
                Join as Educator
              </motion.button>
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex items-center gap-6 mt-6 border-t border-slate-100 pt-6">
             <div className="flex -space-x-4">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64&q=80",
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64&q=80",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64&q=80",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64&q=80"
                ].map((src, i) => (
                   <img key={i} src={src} alt="Student" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                ))}
             </div>
             <p className="text-sm font-medium text-slate-600">
               <span className="font-bold text-slate-900">15,000+</span> Algerian students enrolled.
             </p>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end relative z-10"
        >
          <div className="w-full max-w-md aspect-[4/5] bg-white rounded-3xl flex items-center justify-center relative overflow-hidden shadow-xl border border-slate-200 p-2">
             <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" alt="Students learning" className="w-full h-full object-cover rounded-2xl z-0 filter contrast-[0.95]" />
          </div>
        </motion.div>
      </section>

      {/* The Problem & Solution */}
      <section className="py-32 bg-white px-4 relative overflow-hidden">
        <div className="absolute -left-[20%] top-0 w-[40%] h-[100%] bg-slate-50 -skew-x-[20deg] z-0"></div>
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
          className="max-w-5xl mx-auto relative z-10"
        >
          <div className="flex flex-col md:flex-row gap-16 items-center">
             <div className="w-full md:w-5/12">
                 <motion.h2 variants={fadeInUp} className="text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-6 leading-[1.1]">
                  General English is <span className="italic text-slate-400 font-medium">not enough.</span>
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-lg text-slate-600 leading-relaxed mb-8">
                  Algerian university faculties operate in highly specialized lexicons. The general English you learned in high school doesn't fully prepare you to defend your Master's thesis at USTHB or publish academic research.
                </motion.p>
                <motion.div variants={fadeInUp}>
                   <Link to="#features" className="inline-flex items-center gap-2 font-bold text-slate-800 hover:gap-4 transition-all">
                      Discover our approach <ArrowRight size={16} />
                   </Link>
                </motion.div>
             </div>
             
             <div className="w-full md:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Technical Lexicon", desc: "Glossaries mapped to specific LMD modules.", icon: Search },
                  { title: "Academic Writing", desc: "Master the structure of scientific papers.", icon: FileText },
                  { title: "Oral Defense", desc: "Pronunciation and presentation skills for Soutenance.", icon: Presentation },
                  { title: "Exam Prep", desc: "Practice with actual Algerian university topics.", icon: Target },
                ].map((item, i) => (
                  <motion.div variants={fadeInUp} key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                     <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 mb-4 border border-slate-100">
                        <item.icon size={18} />
                     </div>
                     <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                     <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
             </div>
          </div>
        </motion.div>
      </section>

      {/* Services Showcase */}
      <section id="features" className="py-32 bg-slate-950 px-4 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20">
            <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="px-5 py-2 bg-slate-900 border border-slate-800 rounded-full text-xs font-bold tracking-widest text-slate-400 uppercase mb-6 shadow-sm">Expert Services</motion.span>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl lg:text-5xl font-display font-bold mb-6 text-slate-100">Professional Academic Support</motion.h2>
            <p className="text-lg lg:text-xl text-slate-400 max-w-2xl font-medium">Beyond lessons, we provide direct services to ensure your academic deliverables are flawless.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
             {[
               { icon: FileText, title: 'Methodology Proofreading', desc: 'Have your dissertation (Mémoire) reviewed by experts in formatting & structure.', img: 'https://images.unsplash.com/photo-1455309036818-6440baad2b6a?auto=format&fit=crop&q=80&w=800' },
               { icon: Briefcase, title: 'CV & Cover Letters', desc: 'Applying for Sonatrach or a scholarship abroad? Get a tailored CV.', img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800' },
               { icon: Presentation, title: 'Defense Visual Aids', desc: 'Stunning PowerPoint presentations tailored for your final year project jury.', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800' },
               { icon: Users, title: 'Professionals Directory', desc: 'Connect with certified government translators and legal counsel directly.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800' }
             ].map((service, i) => (
               <motion.div 
                 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                 key={i} className="group rounded-3xl overflow-hidden bg-slate-900 flex flex-col border border-slate-800 hover:border-slate-700 transition-colors"
               >
                  <div className="h-40 w-full relative overflow-hidden">
                     <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply z-10 transition-opacity group-hover:opacity-0"></div>
                     <img src={service.img} alt={service.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                     <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-6">
                       <service.icon size={24} className="text-slate-300" />
                     </div>
                     <h3 className="text-xl font-display font-bold mb-3 text-slate-100">{service.title}</h3>
                     <p className="text-slate-400 font-medium text-sm leading-relaxed mb-6 flex-grow">{service.desc}</p>
                     <p className="text-sm font-bold text-slate-300 flex items-center gap-2 group-hover:gap-3 transition-all cursor-pointer">
                        View Details <ArrowRight size={16} />
                     </p>
                  </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-32 bg-slate-50 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-800 mb-8 border border-slate-200">
             <Quote size={24} />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-16 tracking-tight text-center"
          >
            Trusted by Algerian Students
          </motion.h2>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
          >
             {[
               { name: 'Dr. Amira B.', role: 'Resident', uni: 'CHU Mustapha Bacha', major: 'Medicine', text: '"EngloBridge helped me translate my clinical case studies for an international medical journal. The specific vocabulary lists for cardiology were exactly what I needed."' },
               { name: 'Yacine M.', role: 'Master 2 Student', uni: 'USTHB', major: 'Civil Eng.', text: '"I used to struggle with technical documentation from our lab equipment. The ESP lessons here changed how I approach my engineering modules entirely." ' },
               { name: 'Sara K.', role: 'PhD Candidate', uni: 'Univ Alger 1', major: 'Law', text: '"The methodology proofreading service saved my thesis. They didn\'t just check the grammar; they ensured the legal English tone was perfectly academic."' }
             ].map((t, i) => (
              <motion.div variants={fadeInUp} whileHover={{ y: -5 }} key={i} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative">
                <div className="absolute top-8 right-8 text-slate-100">
                  <Quote size={40} />
                </div>
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center font-display font-bold text-xl text-slate-700 shadow-sm">{t.name[0]}</div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-xs font-semibold text-slate-500">{t.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">
                  {t.uni} <span className="w-1 h-1 rounded-full bg-slate-300"></span> <span className="text-slate-800">{t.major}</span>
                </div>
                <p className="text-slate-700 font-medium leading-relaxed">
                  {t.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-40 bg-slate-950 px-4 text-center overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-5xl lg:text-7xl font-display font-bold text-white mb-6 tracking-tight leading-[1.1]"
          >
            Ready to bridge <br/><span className="italic text-slate-400">the language gap?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-slate-300 mb-12 font-medium"
          >
            Join thousands of Algerian students mastering English in their field and elevating their academic careers.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link to="/auth/login">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto px-10 py-5 bg-white text-slate-900 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors shadow-lg">
                Register as Learner
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const Quote: React.FC<{size?: number; className?: string}> = ({size = 24, className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
    <path d="M14 11c0-2.2 1.8-4 4-4s4 1.8 4 4v7h-8v-7zm-12 0c0-2.2 1.8-4 4-4s4 1.8 4 4v7H2v-7z"/>
  </svg>
);

