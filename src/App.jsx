import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AffiliateTracker from './components/AffiliateTracker';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-slate-900">
      <AffiliateTracker />
      <Navigation />
      <Hero />
      <Solutions />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
