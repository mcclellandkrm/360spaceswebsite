import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ClientLogos from './components/ClientLogos';
import CardsSection from './components/CardsSection';
import CaseStudies from './components/CaseStudies';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MainFocusSection from './components/MainFocusSection';
import NeonCursor from './components/NeonCursor'; // Import the new component
import './App.css';
import './components/NeonCursor.css'; // Import the CSS for the component

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <HeroSection />
        <ClientLogos />
        <MainFocusSection />
        <CardsSection />
        <CaseStudies />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
      <NeonCursor /> {/* Render the new component here */}
    </div>
  );
}

export default App;