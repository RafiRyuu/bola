import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

const NEWS_DATA = [
  { id: 1, title: 'Top Striker Agrees Terms With Premier League Giants for 2026 Season', category: 'Transfers', date: '2 hours ago', img: 'https://images.unsplash.com/photo-1518605368461-1e1e11400e31?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Champions League Final Preview: Tactics, Lineups, and Predictions', category: 'Champions League', date: '5 hours ago', img: 'https://images.unsplash.com/photo-1574629810360-7efbbcb2f414?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'New Offside Technology to be Introduced in Major Leagues', category: 'Technology', date: '1 day ago', img: 'https://images.unsplash.com/photo-1508344928928-7137b2f61e86?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Manager Sacked After Devastating Derby Defeat', category: 'Premier League', date: '1 day ago', img: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80&w=800' },
  { id: 5, title: 'Rising Star Signs 5-Year Contract Extension', category: 'La Liga', date: '2 days ago', img: 'https://images.unsplash.com/photo-1553152531-bc6686940a08?auto=format&fit=crop&q=80&w=800' },
  { id: 6, title: 'World Cup 2026: Stadiums and Cities Guide', category: 'World Cup', date: '3 days ago', img: 'https://images.unsplash.com/photo-1518091043644-c1d44570a2c9?auto=format&fit=crop&q=80&w=800' },
];

const News = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20">
      <div className="container">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-[var(--glass-border)] pb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-4">Latest Football News</h1>
            <p className="text-[var(--text-muted)] text-lg">Stay updated with the beautiful game.</p>
          </div>
          
          <div className="flex gap-2 mt-6 md:mt-0 overflow-x-auto no-scrollbar pb-2">
            <button className="glass px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap text-[var(--primary)] bg-[rgba(16,185,129,0.1)]">All</button>
            <button className="glass px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap hover:text-[var(--primary)] transition-colors">Transfers</button>
            <button className="glass px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap hover:text-[var(--primary)] transition-colors">Premier League</button>
            <button className="glass px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap hover:text-[var(--primary)] transition-colors">Champions League</button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_DATA.map((news, index) => (
            <motion.div 
              key={news.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass overflow-hidden group cursor-pointer"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={news.img} 
                  alt={news.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[var(--primary)] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  {news.category}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-3">
                  <Calendar size={14} />
                  {news.date}
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-[var(--accent)] transition-colors line-clamp-3">
                  {news.title}
                </h3>
                <button className="flex items-center gap-2 text-[var(--primary)] font-semibold text-sm group-hover:gap-3 transition-all">
                  Read More <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button className="btn-glass px-8 py-3">Load More News</button>
        </div>

      </div>
    </div>
  );
};

export default News;
