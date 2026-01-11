import React from 'react';
import { Linkedin, Twitter, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-12 px-6 md:px-12 bg-transparent border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-900/30">
            T
          </div>
          <span className="text-xl font-display font-bold text-white">TDX Labs</span>
        </div>

        <div className="flex gap-10 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
           <a href="#" className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-white transition-colors"><Twitter size={18} /></a>
           <a href="#" className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-white transition-colors"><Linkedin size={18} /></a>
           <a href="#" className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-white transition-colors"><Github size={18} /></a>
        </div>
        
      </div>
      <div className="text-center text-gray-600 text-xs mt-12 font-light">
        © 2024 TDX Labs Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;