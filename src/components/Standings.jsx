import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_STANDINGS = [
  { pos: 1, team: 'Arsenal', played: 38, won: 28, drawn: 5, lost: 5, gd: 62, pts: 89, form: 'WWWWL' },
  { pos: 2, team: 'Man City', played: 38, won: 27, drawn: 7, lost: 4, gd: 58, pts: 88, form: 'WWWWD' },
  { pos: 3, team: 'Liverpool', played: 38, won: 24, drawn: 10, lost: 4, gd: 45, pts: 82, form: 'DWWDD' },
  { pos: 4, team: 'Aston Villa', played: 38, won: 20, drawn: 8, lost: 10, gd: 15, pts: 68, form: 'LWLWW' },
  { pos: 5, team: 'Tottenham', played: 38, won: 20, drawn: 6, lost: 12, gd: 13, pts: 66, form: 'WLLWL' }
];

const Standings = () => {
  return (
    <section className="py-20">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-2/3">
            <h2 className="text-3xl font-bold mb-8">League Table</h2>
            <div className="glass overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[rgba(255,255,255,0.05)] border-b border-[var(--glass-border)]">
                      <th className="p-4 text-[var(--text-muted)] font-medium">#</th>
                      <th className="p-4 text-[var(--text-muted)] font-medium">Club</th>
                      <th className="p-4 text-[var(--text-muted)] font-medium">MP</th>
                      <th className="p-4 text-[var(--text-muted)] font-medium">W</th>
                      <th className="p-4 text-[var(--text-muted)] font-medium">D</th>
                      <th className="p-4 text-[var(--text-muted)] font-medium">L</th>
                      <th className="p-4 text-[var(--text-muted)] font-medium">GD</th>
                      <th className="p-4 text-[var(--primary)] font-bold">Pts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_STANDINGS.map((team, index) => (
                      <motion.tr 
                        key={team.pos}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="border-b border-[var(--glass-border)] hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                      >
                        <td className="p-4 font-semibold">{team.pos}</td>
                        <td className="p-4 font-bold flex items-center gap-3">
                          <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-xs">
                            {team.team.substring(0, 3).toUpperCase()}
                          </div>
                          {team.team}
                        </td>
                        <td className="p-4">{team.played}</td>
                        <td className="p-4">{team.won}</td>
                        <td className="p-4">{team.drawn}</td>
                        <td className="p-4">{team.lost}</td>
                        <td className="p-4">{team.gd > 0 ? `+${team.gd}` : team.gd}</td>
                        <td className="p-4 font-black text-[var(--primary)]">{team.pts}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-3xl font-bold">Top News</h2>
              <Link to="/news" className="text-[var(--primary)] text-sm font-medium hover:text-white transition-colors">See All</Link>
            </div>
            <div className="flex flex-col gap-6">
              {[1, 2, 3].map((i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link to="/news" className="block glass p-5 cursor-pointer hover:bg-[rgba(255,255,255,0.05)] transition-colors group">
                    <div className="text-xs text-[var(--primary)] font-bold mb-2 uppercase tracking-wider">Transfer Rumours</div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-[var(--accent)] transition-colors">
                      Top Striker Agrees Terms With Premier League Giants for 2026 Season
                    </h3>
                    <p className="text-sm text-[var(--text-muted)]">2 hours ago</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Standings;
