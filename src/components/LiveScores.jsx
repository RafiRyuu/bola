import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MOCK_MATCHES = [
  { id: 1, league: 'Premier League', home: 'LIV', away: 'MCI', score: '0 - 0', time: '12\'', status: 'live' },
  { id: 2, league: 'La Liga', home: 'RMA', away: 'BAR', score: '3 - 1', time: 'FT', status: 'finished' },
  { id: 3, league: 'Serie A', home: 'JUV', away: 'INT', score: '1 - 2', time: '88\'', status: 'live' },
  { id: 4, league: 'Bundesliga', home: 'BAY', away: 'DOR', score: 'VS', time: '20:00', status: 'upcoming' },
];

const LiveScores = () => {
  return (
    <section className="py-12 border-y border-[var(--glass-border)] bg-[rgba(255,255,255,0.02)]">
      <div className="container">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Live & Recent</h2>
            <p className="text-[var(--text-muted)]">Real-time updates from top leagues</p>
          </div>
          <Link to="/match/1" className="text-[var(--primary)] font-medium hover:text-white transition-colors">
            View All Matches
          </Link>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {MOCK_MATCHES.map((match, index) => (
            <motion.div 
              key={match.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex-shrink-0"
            >
              <Link to={`/match/${match.id}`} className="block glass p-5 min-w-[300px] cursor-pointer hover:-translate-y-2 transition-transform duration-300">
              <div className="flex justify-between items-center mb-4 text-sm font-medium">
                <span className="text-[var(--text-muted)]">{match.league}</span>
                {match.status === 'live' ? (
                  <span className="text-red-500 animate-pulse flex items-center gap-1">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    {match.time}
                  </span>
                ) : (
                  <span className="text-[var(--text-muted)]">{match.time}</span>
                )}
              </div>
              
              <div className="flex justify-between items-center">
                <span className="font-bold text-xl">{match.home}</span>
                <span className={`font-black text-2xl ${match.status === 'live' ? 'text-[var(--primary)]' : ''}`}>
                  {match.score}
                </span>
                <span className="font-bold text-xl">{match.away}</span>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveScores;
