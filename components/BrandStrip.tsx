import React from 'react';

const BrandStrip: React.FC = () => {
  const brands = ['Acme Corp', 'Quant AI', 'Nebula', 'Vertex', 'Spherule', 'Orbit', 'Hyperion', 'Zenith'];

  return (
    <div className="w-full py-12 border-y border-white/5 bg-[#020105]/50 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
         <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">Powering next-gen companies</p>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-24 px-12">
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <span key={i} className="text-xl md:text-2xl font-display font-bold text-white/20 hover:text-white/50 transition-colors cursor-default select-none">
              {brand}
            </span>
          ))}
        </div>
        
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-24 px-12 ml-full">
            {/* Duplicate for seamless loop if needed, though simple marquee usually enough */}
        </div>

        {/* Fade masks */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020105] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020105] to-transparent z-10" />
      </div>
    </div>
  );
};

export default BrandStrip;