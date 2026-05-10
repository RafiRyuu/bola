import React, { useState, useEffect } from 'react';
import { Menu, X, Trophy, Bell, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ onOpenAuth, isLoggedIn }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass' : 'bg-transparent'}`}
      style={{ padding: scrolled ? '0.75rem 0' : '1.5rem 0' }}
    >
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <Trophy className="text-[#10b981]" size={32} />
          <span className="text-2xl font-bold text-gradient">GOAL26</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-6 font-medium text-[var(--text-muted)]">
            <li><Link to="/" className={`hover:text-white transition-colors ${location.pathname === '/' ? 'text-white font-bold' : ''}`}>Home</Link></li>
            <li><Link to="/match/1" className={`hover:text-white transition-colors ${location.pathname.includes('/match') ? 'text-white font-bold' : ''}`}>Matches</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Standings</Link></li>
            <li><Link to="/news" className={`hover:text-white transition-colors ${location.pathname === '/news' ? 'text-white font-bold' : ''}`}>News</Link></li>
          </ul>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-colors">
            <Search size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-colors">
            <Bell size={20} />
          </button>
          
          {isLoggedIn ? (
            <Link to="/profile" className="w-10 h-10 rounded-full border-2 border-[var(--primary)] overflow-hidden hover:scale-105 transition-transform">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" alt="Profile" className="w-full h-full object-cover" />
            </Link>
          ) : (
            <button onClick={onOpenAuth} className="flex items-center gap-2 btn-primary py-2 px-4">
              <User size={18} />
              <span>Login</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass mt-4 mx-4 p-4 flex flex-col gap-4"
        >
          <Link to="/" className="block py-2 text-white border-b border-[var(--glass-border)]">Home</Link>
          <Link to="/match/1" className="block py-2 text-[var(--text-muted)] border-b border-[var(--glass-border)]">Matches</Link>
          <Link to="/" className="block py-2 text-[var(--text-muted)] border-b border-[var(--glass-border)]">Standings</Link>
          <Link to="/news" className="block py-2 text-[var(--text-muted)] border-b border-[var(--glass-border)]">News</Link>
          {isLoggedIn ? (
            <Link to="/profile" className="btn-glass w-full mt-2 text-center text-[var(--primary)] font-bold">My Profile</Link>
          ) : (
            <button onClick={onOpenAuth} className="btn-primary w-full mt-2">Login</button>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
