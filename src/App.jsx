import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MatchDetails from './pages/MatchDetails';
import News from './pages/News';
import Profile from './pages/Profile';
import AuthModal from './components/AuthModal';
import './index.css';

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Navbar 
        onOpenAuth={() => setIsAuthModalOpen(true)} 
        isLoggedIn={isLoggedIn} 
      />
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onLogin={handleLogin} 
      />

      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/match/:id" element={<MatchDetails />} />
          <Route path="/news" element={<News />} />
          <Route 
            path="/profile" 
            element={<Profile isLoggedIn={isLoggedIn} onLogout={handleLogout} />} 
          />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
