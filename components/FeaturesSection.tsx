import React from 'react';
import { Bot, Cpu, Globe, BarChart3, ArrowUpRight, ShieldCheck, Zap } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="w-full py-32 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-purple-400 font-semibold tracking-widest uppercase mb-4 text-sm flex items-center justify-center md:justify-start gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
            Capabilities
          </h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight">
             Intelligence at <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Scale</span>.
          </h3>
        </div>

        {/* Structured Grid Layout: 3 Columns Top, 2 Columns Bottom */}
        <div className="flex flex-col gap-6">
          
          {/* Row 1: Core Technologies (3 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="group relative rounded-[2rem] bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 p-8 hover:border-purple-500/30 transition-all duration-500 overflow-hidden">
               <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="w-14 h-14 rounded-2xl bg-[#0A0A12] border border-white/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Bot size={28} />
               </div>
               <h4 className="text-2xl font-bold text-white mb-3">AI Agents</h4>
               <p className="text-gray-400 leading-relaxed">Autonomous workflows that handle customer support and operations 24/7 without human oversight.</p>
            </div>

            {/* Card 2 */}
            <div className="group relative rounded-[2rem] bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 p-8 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden">
               <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="w-14 h-14 rounded-2xl bg-[#0A0A12] border border-white/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <BarChart3 size={28} />
               </div>
               <h4 className="text-2xl font-bold text-white mb-3">Deep Analytics</h4>
               <p className="text-gray-400 leading-relaxed">Predictive modeling dashboards that turn raw data into actionable growth strategies.</p>
            </div>

            {/* Card 3 */}
            <div className="group relative rounded-[2rem] bg-gradient-to-b from-white/[0.08] to-transparent border border-white/10 p-8 hover:border-blue-500/30 transition-all duration-500 overflow-hidden">
               <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="w-14 h-14 rounded-2xl bg-[#0A0A12] border border-white/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck size={28} />
               </div>
               <h4 className="text-2xl font-bold text-white mb-3">Security First</h4>
               <p className="text-gray-400 leading-relaxed">Enterprise-grade encryption and SOC2 compliant architecture for your most sensitive data.</p>
            </div>

          </div>

          {/* Row 2: Deep Dives (2 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Wide Card 1 */}
            <div className="group relative rounded-[2rem] bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent border border-white/10 p-10 hover:border-white/20 transition-all duration-500 flex flex-col md:flex-row items-center gap-8 overflow-hidden">
               {/* Abstract background graphic */}
               <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               
               <div className="flex-1 relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400">
                        <Globe size={20} />
                     </div>
                     <span className="text-pink-300 font-semibold tracking-wide text-sm uppercase">Web3 Native</span>
                  </div>
                  <h4 className="text-3xl font-bold text-white mb-4">Decentralized Infrastructure</h4>
                  <p className="text-gray-400 mb-6 text-lg">Smart contracts, dApps, and tokenomics built for the future internet.</p>
                  <div className="flex items-center gap-2 text-white font-medium group-hover:translate-x-2 transition-transform cursor-pointer">
                     Explore Web3 <ArrowUpRight size={18} />
                  </div>
               </div>
               <div className="w-full md:w-1/3 h-40 bg-[#0A0A12] rounded-xl border border-white/10 relative overflow-hidden group-hover:shadow-[0_0_30px_-5px_rgba(236,72,153,0.3)] transition-shadow">
                  <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full border-2 border-dashed border-pink-500/30 animate-spin-slow"></div>
                  </div>
               </div>
            </div>

            {/* Wide Card 2 */}
            <div className="group relative rounded-[2rem] bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent border border-white/10 p-10 hover:border-white/20 transition-all duration-500 flex flex-col md:flex-row items-center gap-8 overflow-hidden">
               <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               
               <div className="flex-1 relative z-10">
                   <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <Cpu size={20} />
                     </div>
                     <span className="text-cyan-300 font-semibold tracking-wide text-sm uppercase">Full-Stack</span>
                  </div>
                  <h4 className="text-3xl font-bold text-white mb-4">End-to-End Engineering</h4>
                  <p className="text-gray-400 mb-6 text-lg">From architectural blueprints to high-availability production deployment.</p>
                  <div className="flex items-center gap-2 text-white font-medium group-hover:translate-x-2 transition-transform cursor-pointer">
                     View Stack <ArrowUpRight size={18} />
                  </div>
               </div>
               <div className="w-full md:w-1/3 h-40 bg-[#0A0A12] rounded-xl border border-white/10 relative overflow-hidden group-hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.3)] transition-shadow">
                  {/* Code snippet visual */}
                  <div className="p-4 space-y-2 opacity-50">
                      <div className="w-full h-2 bg-cyan-500/20 rounded"></div>
                      <div className="w-2/3 h-2 bg-purple-500/20 rounded"></div>
                      <div className="w-3/4 h-2 bg-white/10 rounded"></div>
                  </div>
               </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;