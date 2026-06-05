import React from 'react';
import { motion } from 'framer-motion';

// --- Page Transition Wrapper ---
// Using simple fade to avoid layout thrashing
export const PageTransition: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`w-full ${className}`}
    >
      {children}
    </motion.div>
  );
};

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', fullWidth, size = 'md', className = '', ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-primary-DEFAULT disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary-DEFAULT hover:bg-primary-hover text-white shadow-md shadow-blue-500/20 active:translate-y-[1px]",
    gradient: "bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 text-white shadow-lg shadow-indigo-500/30 active:translate-y-[1px]",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm",
    outline: "bg-transparent border-2 border-primary-DEFAULT text-primary-DEFAULT hover:bg-blue-50",
    ghost: "bg-transparent text-slate-600 hover:text-primary-DEFAULT hover:bg-slate-100"
  };

  const sizes = {
    sm: "py-2 px-3 text-xs",
    md: "py-2.5 px-5 text-sm",
    lg: "py-3.5 px-8 text-base",
  };

  const width = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${width} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// --- Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, icon, rightElement, error, className = '', ...props }) => {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-bold text-slate-700 ml-1">{label}</label>}
      <div className="relative group">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-DEFAULT transition-colors">
            {icon}
          </div>
        )}
        <input
          className={`block w-full rounded-xl border bg-white
            ${error 
              ? 'border-red-500 focus:border-red-500 focus:ring-red-100' 
              : 'border-slate-200 hover:border-slate-300 focus:border-primary-DEFAULT focus:ring-4 focus:ring-blue-50'} 
            ${icon ? 'pl-10' : 'pl-4'} 
            ${rightElement ? 'pr-10' : 'pr-4'} 
            py-3 text-slate-900 placeholder-slate-400 
            focus:outline-none transition-all duration-200 sm:text-sm shadow-sm ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
      {error && (
        <p className="text-xs text-red-500 ml-1 font-medium animate-fade-in">{error}</p>
      )}
    </div>
  );
};

// --- Card ---
export const Card: React.FC<{ children: React.ReactNode; className?: string; hoverEffect?: boolean; onClick?: () => void }> = ({ children, className = '', hoverEffect = false, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        bg-white rounded-2xl border border-slate-100 shadow-sm
        ${hoverEffect ? 'hover:shadow-lg hover:shadow-slate-200/50 hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
