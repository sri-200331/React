import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Home from './pages/Home';
import Details from './pages/Details';
import Planner from './pages/Planner';
import FavoritesPage from './pages/FavoritesPage';
import './App.css';

function App() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Create animated particles
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      size: Math.random() * 100 + 50,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 20 + 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <Router>
      <div className="App position-relative">
        {/* Animated Background */}
        <div className="animated-bg"></div>
        
        {/* Floating Particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle position-fixed"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}vw`,
              animation: `float ${particle.duration}s infinite linear`,
              animationDelay: `${particle.id}s`,
              background: 'var(--primary-gradient)',
              opacity: 0.1,
              borderRadius: '50%',
              zIndex: -1,
            }}
          />
        ))}

        <Header />
        
        <main className="main-content">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/recipe/:id" element={<Details />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/favorites" element={<FavoritesPage />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}

export default App;