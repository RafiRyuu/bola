import React from 'react';
import { Trophy, Globe, Mail, Link, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black/50 border-t border-[var(--glass-border)] pt-16 pb-8 mt-20">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="text-[var(--primary)]" size={28} />
              <span className="text-xl font-bold text-gradient">GOAL26</span>
            </div>
            <p className="text-[var(--text-muted)] text-sm mb-6">
              The ultimate destination for football fans. Get the latest news, live scores, and in-depth analytics.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[var(--primary)] transition-colors"><Globe size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[var(--primary)] transition-colors"><Mail size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[var(--primary)] transition-colors"><Link size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[var(--primary)] transition-colors"><MessageCircle size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Competitions</h4>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Premier League</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">La Liga</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Serie A</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Champions League</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">World Cup 2026</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Live Scores</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Tables</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">Transfers</a></li>
              <li><a href="#" className="hover:text-[var(--primary)] transition-colors">News</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-[var(--text-muted)] mb-4">Subscribe to get the latest football news delivered to your inbox.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] rounded-l-md px-4 py-2 w-full focus:outline-none focus:border-[var(--primary)]"
              />
              <button className="bg-[var(--primary)] text-white px-4 py-2 rounded-r-md font-semibold hover:bg-[#059669] transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-[var(--glass-border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--text-muted)] text-sm">
            &copy; 2026 GOAL26. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-[var(--text-muted)]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
