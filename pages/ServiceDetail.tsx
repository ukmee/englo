import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams } from 'react-router-dom';

export const ServiceDetail: React.FC = () => {
  const { id } = useParams();
  const [file, setFile] = useState<File | null>(null);
  
  const isProofreading = id === 'proofreading' || !id;
  const serviceTitle = isProofreading ? 'Dissertation & Methodology Proofreading' : 
                       id === 'cv' ? 'CV & Motivational Letter' : 'Defense Visual Aids';
  const serviceDesc = isProofreading ? 'Submit your Mémoire or PhD Thesis for rigorous review.' :
                      id === 'cv' ? 'Upload your current CV for a complete restructure and translation.' : 'Upload your research data to get a professionally designed scientific poster.';

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl flex flex-col lg:flex-row gap-10">
      <div className="flex-1">
        <div className="mb-10">
          <h1 className="text-3xl font-display font-bold text-blue-950 mb-2">{serviceTitle}</h1>
          <p className="text-slate-500 font-medium">{serviceDesc}</p>
        </div>

        <div className="mb-10">
           <h3 className="text-lg font-bold text-blue-950 mb-4 flex items-center gap-2"><span className="w-6 h-6 rounded bg-blue-100 text-blue-700 flex items-center justify-center text-sm">1</span> Project Guidelines</h3>
           <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 font-medium mb-6">
              <li>Ensure your document is in Word format (.docx or .doc).</li>
              <li>Names of your professors/supervisors strictly anonymized.</li>
              <li>Include your university guidelines (e.g. LMD typography rules) in the notes below.</li>
           </ol>
        </div>

        <motion.div 
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleFileDrop}
          whileHover={{ scale: 1.01, backgroundColor: '#f8fafc' }}
          className="bg-white border-2 border-dashed border-slate-300 rounded-3xl p-12 flex flex-col items-center justify-center text-center transition-all mb-10 cursor-pointer hover:border-blue-400"
        >
           <AnimatePresence mode="wait">
             {!file ? (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                   <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6">
                      <Upload size={28} className="text-slate-400" />
                   </div>
                   <p className="font-bold text-blue-950 mb-2 text-lg">Drop your document here</p>
                   <p className="text-sm text-slate-500 font-medium">Click to browse (DOC, DOCX, ZIP up to 50MB)</p>
                </motion.div>
             ) : (
                <motion.div key="filled" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center">
                   <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-6">
                      <FileText size={28} className="text-emerald-500" />
                   </div>
                   <p className="font-bold text-emerald-700 mb-2 text-lg">{file.name}</p>
                   <p className="text-sm text-slate-500 font-medium">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </motion.div>
             )}
           </AnimatePresence>
        </motion.div>

        <div className="mb-10">
          <h3 className="text-lg font-bold text-blue-950 mb-4 flex items-center gap-2"><span className="w-6 h-6 rounded bg-blue-100 text-blue-700 flex items-center justify-center text-sm">2</span> Select SLA & Depth</h3>
          <div className="space-y-3">
             {[
               { title: 'Standard Grammar Review', desc: 'Basic spelling, punctuation, and flow.', time: '3-4 Days' },
               { title: 'Full Structural Edit', desc: 'Paragraph restructuring, logic, and phrasing.', time: '5-7 Days' },
               { title: 'Complete Methodology Audit', desc: 'Deep dive into scientific structure (IEEE/APA) & references.', time: '10 Days minimum' }
             ].map((type, i) => (
                <motion.label 
                  whileHover={{ x: 4 }}
                  key={i} 
                  className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-colors ${i === 2 ? 'border-blue-700 bg-blue-50/50 shadow-sm' : 'border-slate-200 bg-white hover:bg-slate-50'}`}
                >
                   <div className="mt-1">
                     <input type="radio" name="type" className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-600" defaultChecked={i === 2} />
                   </div>
                   <div className="flex-1">
                      <div className="flex justify-between items-baseline mb-1">
                         <span className="font-bold text-blue-950">{type.title}</span>
                         <span className="text-xs font-bold text-slate-500 bg-white px-2 py-1 rounded border border-slate-200">{type.time}</span>
                      </div>
                      <p className="text-sm text-slate-600 font-medium">{type.desc}</p>
                   </div>
                </motion.label>
             ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-blue-950 mb-4 flex items-center gap-2"><span className="w-6 h-6 rounded bg-blue-100 text-blue-700 flex items-center justify-center text-sm">3</span> Additional Context</h3>
          <textarea 
            rows={5} 
            placeholder="E.g., I struggle with the transition between Chapter 1 and Chapter 2, please pay special attention to the transition phrases..."
            className="w-full p-5 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 resize-none transition-all font-medium text-sm text-blue-950 shadow-sm shadow-slate-100"
          ></textarea>
        </div>
      </div>

      <div className="w-full lg:w-[360px] shrink-0">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 sticky top-6 shadow-sm">
           <h3 className="text-2xl font-display font-bold text-blue-950 mb-8">Quote Summary</h3>
           
           <div className="space-y-5 text-sm mb-8 border-b border-slate-100 pb-8 font-medium">
              <div className="flex justify-between">
                 <span className="text-slate-500">Service Fee</span>
                 <span className="font-bold text-slate-800">2,500 DZD</span>
              </div>
              <div className="flex justify-between">
                 <span className="text-slate-500">Tier: Full Methodology Check</span>
                 <span className="font-bold text-slate-800">2,000 DZD</span>
              </div>
              <div className="flex justify-between">
                 <span className="text-slate-500">Priority Processing</span>
                 <span className="font-bold text-slate-800">0 DZD</span>
              </div>
           </div>
           
           <div className="flex justify-between items-end mb-4">
              <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">Total Estimated Cost</span>
              <span className="font-display font-bold text-blue-950 text-3xl">4,500 <span className="text-lg text-slate-400">DZD</span></span>
           </div>
           <p className="text-[11px] text-slate-400 text-center mb-8 font-medium">Final cost may adjust based on word count over 10,000 words. We'll confirm before charging.</p>
           
           <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-colors">
              <CheckCircle2 size={18} /> Submit Request
           </motion.button>
           
           <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-xs font-bold text-emerald-800 flex items-start gap-2 leading-relaxed">
             <span className="shrink-0 text-emerald-600">🔒</span>
             Payments are securely held in escrow until you approve the final revised document.
           </div>
        </div>
      </div>
    </motion.div>
  );
};
