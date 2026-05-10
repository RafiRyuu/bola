import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      onLogin();
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          ></motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="glass-panel relative w-full max-w-md p-8 overflow-hidden"
          >
            {/* Decorative blob */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--primary)] rounded-full filter blur-[60px] opacity-20"></div>

            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-colors z-10"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-8 relative z-10">
              <h2 className="text-3xl font-bold mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
              <p className="text-[var(--text-muted)] text-sm">
                {isLogin ? 'Enter your details to access your account' : 'Join the ultimate football community'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              {!isLogin && (
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-muted)]">
                    <User size={18} />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    required
                    className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                  />
                </div>
              )}

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-muted)]">
                  <Mail size={18} />
                </div>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required
                  className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--text-muted)]">
                  <Lock size={18} />
                </div>
                <input 
                  type="password" 
                  placeholder="Password" 
                  required
                  className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[var(--primary)] transition-colors"
                />
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <a href="#" className="text-xs text-[var(--primary)] hover:text-white transition-colors">Forgot Password?</a>
                </div>
              )}

              <button type="submit" className="btn-primary w-full py-3 mt-4 text-lg">
                {isLogin ? 'Sign In' : 'Sign Up'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-[var(--text-muted)] relative z-10">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-[var(--primary)] font-bold hover:text-white transition-colors"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
