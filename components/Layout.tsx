import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, LogOut, LayoutDashboard, Wrench, BookOpen, GraduationCap, MessageSquare, User, Layout, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Marketing Layout ---
export const MarketingLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-body bg-white text-slate-900">
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white shadow-sm border-b border-slate-100' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-28">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img src="/englologo.png" alt="EngloBridge Logo" className="h-10 w-auto object-contain" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              <div className="flex items-center gap-8 font-medium text-slate-600">
                <Link to="/" className="text-slate-900 border-b-2 border-slate-900 pb-1">Home</Link>
                <Link to="#" className="hover:text-slate-900 transition-colors">About</Link>
                <Link to="#" className="hover:text-slate-900 transition-colors">Services</Link>
                <Link to="#" className="hover:text-slate-900 transition-colors">Contact</Link>
              </div>
              
              <div className="flex items-center gap-6 border-l border-slate-200 pl-6">
                <div className="flex items-center bg-slate-100 rounded-full p-1 text-sm font-medium">
                  <Globe size={16} className="mx-2 text-slate-500" />
                  <button className="px-3 py-1 bg-white rounded-full shadow-sm text-slate-900">EN</button>
                  <button className="px-3 py-1 text-slate-500 hover:text-slate-900">FR</button>
                  <button className="px-3 py-1 text-slate-500 hover:text-slate-900">AR</button>
                </div>
                
                <Link to="/teacher-login" className="text-sm font-medium hover:text-slate-900 transition-colors">
                  I am a Teacher
                </Link>
                <Link to="/auth/login">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-slate-900 text-white text-sm font-medium px-6 py-2.5 rounded hover:bg-slate-800 transition-colors">
                    I am a Learner
                  </motion.button>
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center gap-4">
              <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <div className="flex flex-col gap-4 font-medium text-slate-600">
                  <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                  <Link to="#" onClick={() => setIsOpen(false)}>About</Link>
                  <Link to="#" onClick={() => setIsOpen(false)}>Services</Link>
                  <Link to="#" onClick={() => setIsOpen(false)}>Contact</Link>
                  
                  <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
                    <Link to="/teacher-login" onClick={() => setIsOpen(false)}>I am a Teacher</Link>
                    <Link to="/auth/login" onClick={() => setIsOpen(false)} className="bg-slate-900 text-white text-center py-3 rounded">
                      I am a Learner
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main className="flex-grow flex flex-col">
        {children}
      </main>
      
      {/* Basic Footer for Landing */}
      <footer className="border-t border-slate-200 bg-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img src="/englologo.png" alt="EngloBridge Logo" className="h-10 w-auto object-contain" />
              </div>
              <p className="text-slate-500 text-sm italic mb-4">Bridge the Gap. Master the Language.</p>
              <p className="text-slate-600 text-sm">A specialized ESP platform for Algerian university students.</p>
            </div>
            <div>
              <h4 className="font-display font-bold text-blue-950 mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                <li><Link to="/" className="hover:text-blue-900 transition-colors">Home</Link></li>
                <li><Link to="#" className="hover:text-blue-900 transition-colors">About</Link></li>
                <li><Link to="#" className="hover:text-blue-900 transition-colors">Services</Link></li>
                <li><Link to="#" className="hover:text-blue-900 transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-blue-950 mb-6">Services</h4>
              <ul className="space-y-3 text-sm text-slate-600 font-medium">
                <li><Link to="#" className="hover:text-blue-900 transition-colors">Proofreading & Methodology</Link></li>
                <li><Link to="#" className="hover:text-blue-900 transition-colors">CV & Motivational Letter</Link></li>
                <li><Link to="#" className="hover:text-blue-900 transition-colors">Visual Aids</Link></li>
                <li><Link to="#" className="hover:text-blue-900 transition-colors">The Professionals</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-blue-950 mb-6">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2"><div className="w-4 h-4 rounded-full border border-slate-400" /> contact@englobridge.dz</li>
                <li className="flex items-center gap-2"><div className="w-4 h-4 rounded-full border border-slate-400" /> support@englobridge.dz</li>
                <li className="flex items-center gap-2 mt-2 pt-2"><div className="w-4 h-4 rounded-full border border-slate-400" /> Algiers, Algeria</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- Auth Layout ---
export const AuthLayout: React.FC<{ children: React.ReactNode, leftContent: React.ReactNode }> = ({ children, leftContent }) => {
  return (
    <div className="min-h-screen flex bg-slate-50 font-body selection:bg-blue-100">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 flex-col justify-between p-12 bg-gradient-to-br from-slate-950 to-slate-900 relative overflow-hidden text-white">
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-[0.05]" 
             style={{ 
               backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
               backgroundSize: '80px 80px' 
             }} 
        />

        <div className="z-10 bg-white/10 backdrop-blur-md w-max pr-6 rounded-full inline-flex items-center mb-8 border border-white/10">
           <div className="px-4 py-1.5 rounded-full text-xs font-semibold mr-4 flex items-center gap-2 text-white bg-white/20">
             <Globe size={14} /> EN <span className="text-blue-300">FR</span> <span className="text-blue-300">AR</span>
           </div>
        </div>
        
        <div className="z-10 mb-auto mt-12">
          <Link to="/" className="flex items-center gap-3 mb-16">
            <img src="/englologo.png" alt="EngloBridge Logo" className="h-14 w-auto object-contain bg-white rounded-3xl p-3 shadow-lg shadow-black/20" />
          </Link>
          
          <div className="max-w-lg mt-24">
            {leftContent}
          </div>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-32 bg-white relative shadow-[-20px_0_40px_rgb(0,0,0,0.05)] z-20">
        <div className="lg:hidden absolute top-8 left-8 text-center w-full">
          <Link to="/" className="inline-flex items-center gap-3 mx-auto pb-8 border-b border-slate-100 mt-4">
            <img src="/englologo.png" alt="EngloBridge Logo" className="h-10 w-auto object-contain" />
          </Link>
        </div>
        <div className="w-full max-w-md mx-auto pt-32 lg:pt-0">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- Dashboard Layout ---
export const DashboardLayout: React.FC<{ children: React.ReactNode, userRole: string, onLogout: () => void }> = ({ children, userRole, onLogout }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Services', path: '/dashboard/services', icon: Wrench },
    { name: 'Lessons', path: '/dashboard/lessons', icon: BookOpen },
    { name: 'Courses', path: '/dashboard/courses', icon: GraduationCap },
    { name: 'Chat Hub', path: '/dashboard/chat', icon: MessageSquare },
    { name: 'My Profile', path: '/dashboard/profile', icon: User },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50 font-body">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 flex-col bg-white border-r border-slate-200">
        <div className="p-6">
          <div className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-6 w-max border border-slate-200">
            Learner Portal
          </div>
          <Link to="/dashboard" className="flex items-center gap-6 mb-10 pl-2">
            <img src="/englologo.png" alt="EngloBridge Logo" className="h-10 w-auto object-contain" />
          </Link>
          
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-sm transition-colors ${
                    isActive 
                      ? 'bg-slate-900 text-white shadow-sm' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <item.icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
        
        <div className="mt-auto p-6 space-y-6">
          <div className="flex items-center bg-slate-100 rounded p-1 text-xs font-medium w-max">
            <button className="px-4 py-1 bg-white rounded shadow-sm text-blue-950">EN</button>
            <button className="px-4 py-1 text-slate-400 hover:text-slate-600">FR</button>
            <button className="px-4 py-1 text-slate-400 hover:text-slate-600">AR</button>
          </div>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden pb-16 lg:pb-0">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
           <Link to="/dashboard" className="flex items-center gap-3">
             <img src="/englologo.png" alt="EngloBridge Logo" className="h-6 w-auto object-contain" />
           </Link>
           <button onClick={onLogout} className="text-sm font-bold text-slate-500">
             Sign Out
           </button>
        </div>
        
        {/* Mobile Bottom Nav */}
        <nav className="border-t border-slate-200 bg-white fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-2 py-2 lg:hidden pb-safe">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex flex-col items-center justify-center w-full gap-1 py-1 ${
                  isActive ? 'text-blue-900' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-blue-900' : 'text-slate-400'} />
                <span className="text-[10px] font-bold mt-0.5 truncate text-center max-w-[60px]">{item.name === 'Chat Hub' ? 'Chat' : item.name === 'Dashboard' ? 'Home' : item.name === 'My Profile' ? 'Profile' : item.name}</span>
              </Link>
            );
          })}
        </nav>
        
        <div className="flex-1 overflow-auto p-4 sm:p-8 lg:p-12">
          {children}
        </div>
      </main>
    </div>
  );
};

