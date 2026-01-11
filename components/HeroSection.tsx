import React from 'react';
import { ArrowRight, Sparkles, Play } from 'lucide-react';
import OrbitVisual from './OrbitVisual';

const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-[90vh] pt-32 pb-12 flex flex-col justify-center overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="px-6 md:px-12 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        
        {/* Left Column: Text Content */}
        <div className="flex flex-col items-start gap-8 lg:max-w-xl">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 shadow-sm backdrop-blur-md cursor-default hover:bg-white/[0.05] transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            <span className="text-xs font-semibold text-purple-200 uppercase tracking-widest">Enterprise AI Agency</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.05] tracking-tight text-white">
            Transform your <br />
            business with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-300 to-white animate-pulse-glow">Intelligent AI</span>
          </h1>

          <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
            We engineer autonomous agents, scalable platforms, and predictive models that drive enterprise growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-4">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-black font-bold text-sm hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
              Start Project
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border border-white/10 text-white font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2 backdrop-blur-sm group">
              <Play className="w-4 h-4 fill-white text-white group-hover:scale-110 transition-transform" />
              How It Works
            </button>
          </div>

          {/* Mini social proof */}
          <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
             <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border border-[#020105] bg-gray-800 overflow-hidden">
                        <img src={`https://picsum.photos/40/40?random=${i+10}`} alt="User" className="w-full h-full object-cover opacity-80" />
                    </div>
                ))}
             </div>
             <p>Trusted by 500+ innovative founders</p>
          </div>
        </div>

        {/* Right Column: Visualization */}
        <div className="relative w-full h-[450px] md:h-[600px] flex items-center justify-center lg:justify-end perspective-1000">
          <OrbitVisual />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;