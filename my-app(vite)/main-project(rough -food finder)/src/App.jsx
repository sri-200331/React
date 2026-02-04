import React from 'react';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Details from './pages/Details';
import Planner from './pages/Planner';
import FavoritesPage from './pages/FavoritesPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
  
    <Router>
      <div className="App">
        <Header />
        <main className="container-fluid p-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recipe/:id" element={<Details />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </main>
      </div>
    </Router>
      </BrowserRouter>
  );
}

export default App;