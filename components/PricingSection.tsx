import React from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="w-full py-32 px-6 md:px-12 relative z-10">
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Simple, Transparent Pricing</h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Choose the model that fits your growth stage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Audit Plan */}
          <div className="h-full p-10 rounded-[2.5rem] bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 hover:border-white/20 transition-all backdrop-blur-md flex flex-col group">
            <h3 className="text-xl font-bold text-white mb-2">Audit & Strategy</h3>
            <div className="text-4xl font-display font-bold text-white mb-6">$4,999</div>
            <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">Perfect for startups needing a technical roadmap and feasibility assessment before building.</p>
            
            <ul className="space-y-4 mb-10">
              {["Architecture Review", "AI Opportunity Report", "Security Assessment", "Roadmap Strategy"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                  <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center"><Check size={12} className="text-white" /></div> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white font-semibold transition-colors">
              Book Audit
            </button>
          </div>

          {/* MVP Plan - Highlighted */}
          <div className="h-full p-10 rounded-[2.5rem] bg-[#0F0E1D] border border-purple-500/50 relative shadow-[0_0_60px_-15px_rgba(168,85,247,0.2)] flex flex-col transform lg:-translate-y-8 z-10">
            {/* Glows */}
            <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 to-transparent rounded-[2.5rem] pointer-events-none" />
            
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
              Most Popular
            </div>
            
            <div className="flex items-center gap-2 mb-2 relative">
              <h3 className="text-xl font-bold text-white">Express MVP</h3>
              <Sparkles size={16} className="text-purple-400" />
            </div>
            <div className="text-5xl font-display font-bold text-white mb-6 relative">$15k</div>
            <p className="text-gray-300 text-sm mb-8 flex-grow leading-relaxed relative">Go from concept to functional product in 4 weeks. Includes design, dev, and deployment.</p>
            
            <ul className="space-y-4 mb-10 relative">
              {[
                "Web & Mobile App",
                "User Auth & Database",
                "AI Model Integration",
                "Admin Dashboard",
                "IP Ownership",
                "Deployment Setup"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white text-sm">
                  <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/50">
                    <Check size={12} strokeWidth={3} />
                  </div>
                   {item}
                </li>
              ))}
            </ul>
            <button className="relative w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Start Building
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="h-full p-10 rounded-[2.5rem] bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 hover:border-white/20 transition-all backdrop-blur-md flex flex-col group">
            <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
            <div className="text-4xl font-display font-bold text-white mb-6">Custom</div>
            <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">Dedicated engineering teams for large-scale platforms and complex AI training.</p>
            
            <ul className="space-y-4 mb-10">
              {["Custom LLM Fine-Tuning", "Dedicated Dev Team", "24/7 SLA Support", "On-Premise Deployment"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                  <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center"><Check size={12} className="text-white" /></div> {item}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-white font-semibold transition-colors flex items-center justify-center gap-2">
              Contact Sales <ArrowRight size={16} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PricingSection;