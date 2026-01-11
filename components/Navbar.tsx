import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'py-4 bg-[#020105]/80 backdrop-blur-xl border-white/5' 
          : 'py-6 bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-[0_0_20px_rgba(139,92,246,0.3)] group-hover:scale-105 transition-transform duration-300">
            T
          </div>
          <span className="text-lg font-display font-bold tracking-tight text-white group-hover:text-gray-200 transition-colors">TDX Labs</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">Solutions</a>
          <a href="#process" className="hover:text-white transition-colors">Process</a>
          <a href="#stats" className="hover:text-white transition-colors">Why Us</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
            Log In
          </button>
          <button className="group relative px-5 py-2 rounded-full bg-white text-black text-sm font-semibold transition-all hover:bg-gray-200 overflow-hidden">
             <span className="relative z-10 flex items-center gap-2">
               Book Demo <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
             </span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-300 hover:text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#020105] border-t border-white/10 p-6 flex flex-col gap-6 md:hidden shadow-2xl h-[calc(100vh-80px)] overflow-y-auto">
          <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-display font-medium text-gray-300 hover:text-white">Solutions</a>
          <a href="#process" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-display font-medium text-gray-300 hover:text-white">Process</a>
          <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-display font-medium text-gray-300 hover:text-white">Pricing</a>
          <hr className="border-white/10 my-2" />
          <button className="w-full py-4 rounded-xl bg-white text-black font-bold text-lg">Book Demo</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;