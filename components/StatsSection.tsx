import React from 'react';

const StatsSection: React.FC = () => {
  const stats = [
    { value: "$500M+", label: "Capital Processed" },
    { value: "99.99%", label: "Uptime SLA" },
    { value: "4 Weeks", label: "Average MVP Time" },
    { value: "24/7", label: "Engineer Support" },
  ];

  return (
    <section id="stats" className="w-full py-12 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
            {/* Single Glass Strip Container */}
            <div className="w-full rounded-2xl bg-gradient-to-r from-white/[0.03] via-white/[0.05] to-white/[0.03] border border-white/10 backdrop-blur-xl p-8 relative overflow-hidden">
                
                {/* Shine Animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] animate-shimmer" />

                <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="w-full md:w-auto flex-1 flex flex-col items-center justify-center pt-4 md:pt-0 first:pt-0">
                            <div className="text-3xl md:text-5xl font-display font-bold text-white mb-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                                {stat.value}
                            </div>
                            <div className="text-xs md:text-sm font-semibold text-purple-200/50 uppercase tracking-widest">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
};

export default StatsSection;