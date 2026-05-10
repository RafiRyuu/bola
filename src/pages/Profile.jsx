import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings, Heart, MessageSquare, LogOut, Shield, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = ({ isLoggedIn, onLogout }) => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    // If not logged in, redirect to home
    if (!isLoggedIn) {
      navigate('/');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container max-w-4xl">
        
        {/* Profile Header Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 md:p-12 mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent)] rounded-full filter blur-[100px] opacity-20 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className="w-32 h-32 rounded-full border-4 border-[var(--primary)] p-1 relative">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover"
              />
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-[var(--primary)] rounded-full border-2 border-[var(--bg-dark)] flex items-center justify-center">
                <Shield size={14} fill="white" className="text-white" />
              </div>
            </div>
            
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-bold mb-2">John Doe</h1>
              <p className="text-[var(--text-muted)] flex items-center justify-center md:justify-start gap-2 mb-4">
                <MapPin size={16} /> London, UK
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <span className="bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] px-3 py-1 rounded-full text-xs font-semibold">Pro Member</span>
                <span className="bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Heart size={12} className="text-red-500" fill="currentColor" /> Arsenal Fan
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="btn-glass p-3"><Settings size={20} /></button>
              <button onClick={handleLogout} className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 p-3 rounded-full transition-colors">
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats & Activity Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1 space-y-8"
          >
            {/* Stats */}
            <div className="glass p-6">
              <h3 className="font-bold text-lg mb-4 border-b border-[var(--glass-border)] pb-2">Community Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[var(--text-muted)]"><MessageSquare size={16} /> Comments</div>
                  <span className="font-bold">128</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[var(--text-muted)]"><Heart size={16} /> Likes Given</div>
                  <span className="font-bold">842</span>
                </div>
              </div>
            </div>

            {/* Favorite Teams */}
            <div className="glass p-6">
              <h3 className="font-bold text-lg mb-4 border-b border-[var(--glass-border)] pb-2">Favorite Teams</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/1200px-Arsenal_FC.svg.png" className="w-8 h-8 object-contain" alt="Arsenal" />
                  <span className="font-medium">Arsenal</span>
                </div>
                <div className="flex items-center gap-3">
                  <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/1200px-Real_Madrid_CF.svg.png" className="w-8 h-8 object-contain" alt="Real Madrid" />
                  <span className="font-medium">Real Madrid</span>
                </div>
              </div>
              <button className="w-full mt-4 text-xs text-[var(--primary)] hover:text-white transition-colors">Manage Teams</button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 glass p-6"
          >
            <h3 className="font-bold text-lg mb-6 border-b border-[var(--glass-border)] pb-2">Recent Activity</h3>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center shrink-0">
                  <MessageSquare size={18} className="text-[var(--primary)]" />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-muted)] mb-1">Commented on <span className="text-white font-medium cursor-pointer hover:text-[var(--primary)]">Champions League Final Preview</span></p>
                  <div className="bg-[rgba(0,0,0,0.2)] p-3 rounded-lg text-sm border border-[var(--glass-border)]">
                    "I think the midfield battle will decide the game. Can't wait!"
                  </div>
                  <span className="text-xs text-[var(--text-muted)] mt-2 block">2 hours ago</span>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center shrink-0">
                  <Heart size={18} className="text-red-500" />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-muted)] mb-1">Liked the match <span className="text-white font-medium cursor-pointer hover:text-[var(--primary)]">Arsenal 2 - 1 Man Utd</span></p>
                  <span className="text-xs text-[var(--text-muted)] mt-2 block">Yesterday</span>
                </div>
              </div>
              
              <button className="btn-glass w-full text-sm py-2">View All Activity</button>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
