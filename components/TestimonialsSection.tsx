import React from 'react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      quote: "TDX Labs operates at a speed I haven't seen before. They didn't just build software; they rebuilt our entire operational logic.",
      author: "Sarah Chen",
      role: "CTO, FinFlow",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
      quote: "The ROI was immediate. The AI agent they deployed reduced our support ticket volume by 60% in the first month.",
      author: "Marcus Thorne",
      role: "Founder, DataSync",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
      quote: "World-class engineering talent. Their code is clean, documented, and scalable. A true partner for growth.",
      author: "Elena Rodriguez",
      role: "VP Engineering, Nexus",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <section id="testimonials" className="w-full py-32 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-16 text-center">
          Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300">market leaders</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="h-full p-8 rounded-[2rem] bg-gradient-to-b from-white/[0.04] to-transparent border border-white/5 hover:border-white/10 transition-all duration-300 backdrop-blur-sm flex flex-col justify-between group hover:-translate-y-1">
              
              <div className="mb-8">
                <div className="flex text-purple-400 mb-4 gap-1">
                    {[1,2,3,4,5].map(star => <span key={star} className="text-sm">★</span>)}
                </div>
                <p className="text-gray-300 leading-relaxed text-lg font-light">
                    "{t.quote}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <img src={t.image} alt={t.author} className="w-12 h-12 rounded-full border border-white/10 group-hover:border-purple-500/50 transition-colors" />
                <div>
                  <div className="text-white font-bold text-sm">{t.author}</div>
                  <div className="text-gray-500 text-xs tracking-wide uppercase">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;