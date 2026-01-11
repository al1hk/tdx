import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BrandStrip from './components/BrandStrip';
import StatsSection from './components/StatsSection';
import FeaturesSection from './components/FeaturesSection';
import ProcessSection from './components/ProcessSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#020105] relative overflow-hidden text-slate-300 font-sans">
      {/* Cinematic Background Atmosphere - Distributed for full scroll coverage */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Top Hero Glow */}
        <div className="absolute top-[-10%] left-[-10%] w-[70vw] h-[70vw] bg-purple-900/10 rounded-full blur-[120px]" />
        
        {/* Middle Right Glow */}
        <div className="absolute top-[30%] right-[-20%] w-[60vw] h-[60vw] bg-indigo-900/10 rounded-full blur-[150px]" />
        
        {/* Lower Left Glow */}
        <div className="absolute top-[60%] left-[-10%] w-[50vw] h-[50vw] bg-blue-900/10 rounded-full blur-[120px]" />
        
        {/* Bottom Center Glow */}
        <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-purple-900/10 rounded-full blur-[130px]" />
        
        {/* Grain Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>
      </div>

      <div className="relative z-10 flex flex-col w-full">
        <Navbar />
        <main className="flex flex-col gap-0">
          <HeroSection />
          <BrandStrip />
          <StatsSection />
          <FeaturesSection />
          <ProcessSection />
          <TestimonialsSection />
          <PricingSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;