import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Users, BarChart3, ChevronLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const MatchDetails = () => {
  const { id } = useParams();

  // Scroll to top when loaded
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20">
      <div className="container">
        
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-white mb-8 transition-colors">
          <ChevronLeft size={20} />
          Back to Home
        </Link>

        {/* Match Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 mb-12 relative overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--primary)] rounded-full filter blur-[200px] opacity-10 pointer-events-none"></div>

          <div className="text-center mb-6">
            <span className="text-sm font-semibold tracking-wider text-[var(--text-muted)] uppercase">Premier League • Matchday 38</span>
            <div className="mt-2 text-xs bg-red-500/20 text-red-500 px-3 py-1 rounded-full font-bold inline-block animate-pulse">75' LIVE</div>
          </div>

          <div className="flex justify-center items-center gap-8 md:gap-16 mb-8 relative z-10">
            <div className="flex flex-col items-center gap-4 w-32">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)] p-4">
                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/1200px-Arsenal_FC.svg.png" alt="Arsenal" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-xl md:text-2xl text-center">Arsenal</span>
            </div>
            
            <div className="flex flex-col items-center gap-2">
              <div className="text-6xl md:text-8xl font-black text-gradient tracking-widest">2 - 1</div>
            </div>

            <div className="flex flex-col items-center gap-4 w-32">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)] p-4">
                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/7/7a/Manchester_United_FC_crest.svg/1200px-Manchester_United_FC_crest.svg.png" alt="Man Utd" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-xl md:text-2xl text-center">Man Utd</span>
            </div>
          </div>
        </motion.div>

        {/* Stats & Lineups Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Match Stats */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 glass p-6 md:p-8"
          >
            <div className="flex items-center gap-2 mb-8 border-b border-[var(--glass-border)] pb-4">
              <BarChart3 className="text-[var(--primary)]" />
              <h3 className="text-2xl font-bold">Match Stats</h3>
            </div>

            <div className="space-y-6">
              {/* Possession */}
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span>62%</span>
                  <span className="text-[var(--text-muted)] uppercase tracking-wider">Possession</span>
                  <span>38%</span>
                </div>
                <div className="w-full h-3 bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[var(--primary)]" style={{ width: '62%' }}></div>
                  <div className="h-full bg-[var(--accent)]" style={{ width: '38%' }}></div>
                </div>
              </div>

              {/* Shots */}
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span>14</span>
                  <span className="text-[var(--text-muted)] uppercase tracking-wider">Shots</span>
                  <span>6</span>
                </div>
                <div className="w-full h-3 bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[var(--primary)]" style={{ width: '70%' }}></div>
                  <div className="h-full bg-[var(--accent)]" style={{ width: '30%' }}></div>
                </div>
              </div>

              {/* Shots on Target */}
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span>6</span>
                  <span className="text-[var(--text-muted)] uppercase tracking-wider">Shots on Target</span>
                  <span>2</span>
                </div>
                <div className="w-full h-3 bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[var(--primary)]" style={{ width: '75%' }}></div>
                  <div className="h-full bg-[var(--accent)]" style={{ width: '25%' }}></div>
                </div>
              </div>

              {/* Passes */}
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span>520</span>
                  <span className="text-[var(--text-muted)] uppercase tracking-wider">Passes</span>
                  <span>310</span>
                </div>
                <div className="w-full h-3 bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden flex">
                  <div className="h-full bg-[var(--primary)]" style={{ width: '63%' }}></div>
                  <div className="h-full bg-[var(--accent)]" style={{ width: '37%' }}></div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Lineups */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass p-6 md:p-8"
          >
             <div className="flex items-center gap-2 mb-8 border-b border-[var(--glass-border)] pb-4">
              <Users className="text-[var(--primary)]" />
              <h3 className="text-2xl font-bold">Lineups</h3>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-[var(--primary)] mb-3">Arsenal (4-3-3)</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>Raya (GK)</span> <span>22</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>White</span> <span>4</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>Saliba</span> <span>2</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>Gabriel</span> <span>6</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>Zinchenko</span> <span>35</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>Rice</span> <span>41</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1 text-[var(--primary)] font-bold"><span>Ødegaard (C)</span> <span>8</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>Havertz</span> <span>29</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1 text-[var(--primary)] font-bold"><span>Saka</span> <span>7</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>Jesus</span> <span>9</span></li>
                  <li className="flex justify-between border-b border-[var(--glass-border)] pb-1"><span>Martinelli</span> <span>11</span></li>
                </ul>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default MatchDetails;
