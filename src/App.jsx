import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import HowItWorks from './components/HowItWorks';
import Products from './components/Products';
import Features from './components/Features';
import DashboardShowcase from './components/DashboardShowcase';
import SocialProof from './components/SocialProof';
import Statistics from './components/Statistics';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Products />
        <Features />
        <DashboardShowcase />
        <SocialProof />
        <Statistics />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
