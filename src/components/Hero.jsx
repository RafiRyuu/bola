import React from 'react';
import { Play, ArrowRight, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--primary)] rounded-full filter blur-[150px] opacity-10 animate-pulse-glow z-0"></div>
      
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 glass px-4 py-2 w-max rounded-full text-sm text-[var(--primary)] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse"></span>
              LIVE: Champions League Final 2026
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight">
              Experience <br />
              <span className="text-gradient">Football</span> Like <br />
              Never Before
            </h1>
            
            <p className="text-lg text-[var(--text-muted)] max-w-lg leading-relaxed">
              Get the latest scores, breaking news, and in-depth analytics of your favorite teams. Welcome to the future of football.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-4">
              <button className="btn-primary flex items-center gap-2 text-lg">
                Watch Live <Play size={20} fill="currentColor" />
              </button>
              <button className="btn-glass flex items-center gap-2 text-lg">
                View Schedule <Calendar size={20} />
              </button>
            </div>
          </motion.div>

          {/* Hero Image / Featured Match Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel p-6 lg:p-8 relative"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-semibold tracking-wider text-[var(--text-muted)] uppercase">Featured Match</span>
              <span className="text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded font-bold animate-pulse">75'</span>
            </div>

            <div className="flex justify-between items-center mb-8">
              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                  <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/1200px-Arsenal_FC.svg.png" alt="Arsenal" className="w-12 h-12 object-contain" />
                </div>
                <span className="font-bold text-xl">ARS</span>
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="text-5xl font-black text-gradient tracking-widest">2 - 1</div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                  <img src="https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Manchester_United_FC_crest.svg/1200px-Manchester_United_FC_crest.svg.png" alt="Man Utd" className="w-12 h-12 object-contain" />
                </div>
                <span className="font-bold text-xl">MUN</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm text-[var(--text-muted)] border-b border-[var(--glass-border)] pb-2">
                <span>B. Saka 42'</span>
                <span>⚽</span>
                <span></span>
              </div>
              <div className="flex justify-between text-sm text-[var(--text-muted)] border-b border-[var(--glass-border)] pb-2">
                <span></span>
                <span>⚽</span>
                <span>M. Rashford 55'</span>
              </div>
              <div className="flex justify-between text-sm text-[var(--text-muted)] pb-2">
                <span>M. Ødegaard 68'</span>
                <span>⚽</span>
                <span></span>
              </div>
            </div>

            <Link to="/match/1" className="w-full mt-6 flex justify-center items-center gap-2 text-[var(--accent)] font-semibold hover:text-white transition-colors">
              Match Details <ArrowRight size={18} />
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
