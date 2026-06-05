import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Users, Search, Paperclip, MoreVertical, CheckCircle2 } from 'lucide-react';

export const Chat: React.FC = () => {
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Amine B.', time: '10:30 AM', text: 'Hey everyone! Does anyone have the glossary from Prof. Haddad\'s lecture on Concrete Structures?', isMe: false, avatar: 'A' },
    { id: 2, sender: 'Sara K.', time: '10:33 AM', text: 'Yes, I downloaded it from the Resources tab. I\'ll forward it here in a sec.', isMe: false, avatar: 'S' },
    { id: 3, sender: 'Yacine Medjek', time: '10:35 AM', text: 'Awesome, thanks Sara. Are you guys submitting the Lab Report methodology draft today?', isMe: true, avatar: 'Y' },
    { id: 4, sender: 'Sara K.', time: '10:36 AM', text: 'I requested a proofreading service for mine first, it said it takes 24 hours. So probably tomorrow.', isMe: false, avatar: 'S' },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (msg.trim()) {
      setMessages([...messages, { id: Date.now(), sender: 'Yacine Medjek', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), text: msg, isMe: true, avatar: 'Y' }]);
      setMsg('');
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl h-[85vh] flex flex-col items-stretch">
      <div className="mb-6 flex-shrink-0">
        <h1 className="text-3xl font-display font-bold text-blue-950 mb-2">Faculty Hub</h1>
        <p className="text-slate-500 font-medium">Connect with peers from your Master's cohort.</p>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-2xl md:rounded-3xl shadow-sm flex overflow-hidden">
        {/* Sidebar */}
        <div className="hidden md:flex w-80 border-r border-slate-200 flex-col bg-slate-50">
          <div className="p-6 border-b border-slate-200 bg-white">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search chats..." className="w-full pl-9 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-medium" />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
             <div className="p-4">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 pl-2">Faculty Groups</h4>
                <div className="w-full p-3 bg-white rounded-xl border border-slate-200 shadow-sm shadow-slate-900/5 mb-2 cursor-pointer flex items-center gap-3 relative">
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-800 rounded-l-xl"></div>
                   <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <Users size={20} />
                   </div>
                   <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm truncate">Master 1 - Group A</h4>
                      <p className="text-xs text-slate-500 truncate">Sara: I requested a proo...</p>
                   </div>
                </div>
                
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 pl-2 mt-6">Direct Messages</h4>
                {[
                  { name: 'Prof. S. Benali', role: 'Teacher', msg: 'Your methodology is clear.', time: '1d' },
                  { name: 'Dr. Amina K.', role: 'Translator', msg: 'I received the document.', time: '2d' }
                ].map((chat, i) => (
                   <div key={i} className="w-full p-3 hover:bg-white rounded-xl transition-colors cursor-pointer flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center shrink-0 text-sm">
                         {chat.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                         <div className="flex justify-between items-baseline mb-0.5">
                           <h4 className="font-bold text-slate-700 text-sm truncate">{chat.name}</h4>
                           <span className="text-[10px] font-semibold text-slate-400">{chat.time}</span>
                         </div>
                         <p className="text-xs text-slate-500 truncate">{chat.msg}</p>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </div>
        
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
           <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #0f172a 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
           
           {/* Chat Header */}
           <div className="h-16 md:h-20 border-b border-slate-200 px-4 md:px-8 flex items-center justify-between bg-white/80 backdrop-blur z-10 shrink-0">
              <div className="flex items-center gap-3 md:gap-4">
                 <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <Users size={20} />
                 </div>
                 <div>
                    <h3 className="font-bold text-slate-900 leading-tight">Master 1 - Group A</h3>
                    <div className="flex items-center gap-2 text-[10px] md:text-xs font-semibold text-slate-500">
                       <span className="w-2 h-2 rounded-full bg-emerald-500"></span> 24 Members online
                    </div>
                 </div>
              </div>
              <button className="w-10 h-10 rounded-full hover:bg-slate-50 flex items-center justify-center text-slate-400 transition-colors">
                <MoreVertical size={20} />
              </button>
           </div>
           
           {/* Messages Scroll Area */}
           <div className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col gap-6 relative z-10">
              <div className="text-center mb-4">
                 <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest">Today</span>
              </div>
              
              {messages.map((m) => (
                 <div key={m.id} className={`flex gap-3 md:gap-4 max-w-[85%] md:max-w-[80%] ${m.isMe ? 'self-end flex-row-reverse' : ''}`}>
                    {!m.isMe && (
                       <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-100 text-slate-600 font-bold flex flex-shrink-0 items-center justify-center text-xs md:text-sm">
                          {m.avatar}
                       </div>
                    )}
                    <div className={`flex flex-col ${m.isMe ? 'items-end' : 'items-start'}`}>
                       {!m.isMe && <span className="text-[10px] md:text-xs font-bold text-slate-400 mb-1 ml-1">{m.sender}</span>}
                       <div className={`px-4 py-3 md:px-5 md:py-3.5 rounded-2xl text-sm font-medium leading-relaxed ${m.isMe ? 'bg-slate-800 text-white rounded-tr-sm shadow-sm' : 'bg-slate-100 text-slate-700 rounded-tl-sm'}`}>
                          {m.text}
                       </div>
                       <div className="flex items-center gap-1 mt-1 text-[10px] font-semibold text-slate-400">
                          {m.time} {m.isMe && <CheckCircle2 size={12} className="text-slate-400" />}
                       </div>
                    </div>
                 </div>
              ))}
           </div>
           
           {/* Input Area */}
           <div className="p-4 md:p-6 bg-white border-t border-slate-200 shrink-0 z-10">
              <form onSubmit={handleSend} className="flex gap-3 md:gap-4">
                 <div className="flex-1 relative flex items-center">
                    <button type="button" className="absolute left-3 md:left-4 text-slate-400 hover:text-slate-600 transition-colors">
                       <Paperclip size={18} md:size={20} />
                    </button>
                    <input 
                       type="text" 
                       value={msg} 
                       onChange={(e) => setMsg(e.target.value)} 
                       placeholder="Type your message..." 
                       className="w-full pl-10 md:pl-12 pr-4 py-3 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:outline-none focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-50 transition-all text-sm font-medium"
                    />
                 </div>
                 <motion.button 
                   whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                   type="submit" 
                   disabled={!msg.trim()}
                   className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-slate-800 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                 >
                    <Send size={18} className={msg.trim() ? "ml-1" : ""} />
                 </motion.button>
              </form>
           </div>
        </div>
      </div>
    </motion.div>
  );
};