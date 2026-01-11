import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="w-full py-32 px-6 md:px-12 relative flex justify-center">
      
      <div className="w-full max-w-6xl relative overflow-hidden group rounded-[3rem] bg-[#0A0A12]/50 border border-white/10 p-12 md:p-24 text-center backdrop-blur-xl">
        
        {/* Animated Glow inside card */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b from-purple-600/20 via-indigo-600/10 to-transparent opacity-60 blur-[80px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 tracking-tight leading-[1.1]">
            Ready to deploy <br /> the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300">future?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mb-12 font-light">
            Join the forward-thinking companies using TDX Labs to build the next generation of intelligent software.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-200 hover:scale-105 transition-all duration-300 shadow-[0_0_50px_-10px_rgba(255,255,255,0.3)] flex items-center gap-2">
                Start Your Project <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-md">
                Talk to Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;