import React from 'react';

const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Discovery & Strategy",
      desc: "We analyze your infrastructure and identify high-impact AI opportunities before writing a single line of code."
    },
    {
      num: "02",
      title: "Architecture & Design",
      desc: "Our engineers build a scalable, secure blueprint focused on long-term growth and system stability."
    },
    {
      num: "03",
      title: "Agile Development",
      desc: "Rapid two-week sprints with continuous feedback loops. You see working software from day one."
    },
    {
      num: "04",
      title: "Deployment & Scale",
      desc: "Production launch with automated CI/CD pipelines, real-time monitoring, and SLA-backed support."
    }
  ];

  return (
    <section id="process" className="w-full py-32 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-20">
          
          <div className="md:w-1/3 sticky top-32 h-fit">
            <h2 className="text-purple-400 font-semibold tracking-widest uppercase mb-4 text-sm flex items-center gap-2">
              <span className="w-8 h-px bg-purple-400"></span>
              The Process
            </h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              From concept <br/> to <span className="text-white">reality.</span>
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              We've refined our methodology over hundreds of enterprise projects to deliver velocity without technical debt.
            </p>
            <button className="px-8 py-4 rounded-full bg-white text-black font-bold text-sm hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                Start Your Build
            </button>
          </div>

          <div className="md:w-2/3 flex flex-col relative">
            {/* Connecting Line */}
            <div className="absolute left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-purple-500/0 via-purple-500/30 to-purple-500/0 hidden md:block"></div>

            <div className="space-y-8">
                {steps.map((step, idx) => (
                <div key={idx} className="group flex gap-8 relative">
                    <div className="hidden md:flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-[#05050A] border border-white/10 group-hover:border-purple-500 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] flex items-center justify-center z-10 transition-all duration-300 relative">
                            <span className="text-gray-500 group-hover:text-white font-mono text-sm font-bold">{step.num}</span>
                        </div>
                    </div>
                    
                    <div className="flex-1 p-8 rounded-3xl bg-gradient-to-b from-white/[0.05] to-transparent border border-white/5 hover:border-purple-500/30 hover:bg-white/[0.06] transition-all duration-300 backdrop-blur-md group-hover:translate-x-2">
                        <h4 className="text-xl font-bold text-white mb-3 group-hover:text-purple-200 transition-colors">{step.title}</h4>
                        <p className="text-gray-400 leading-relaxed text-sm">{step.desc}</p>
                    </div>
                </div>
                ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProcessSection;