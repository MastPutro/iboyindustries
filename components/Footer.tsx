import React from 'react';
import { Terminal } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
           <Terminal className="w-5 h-5 text-cyan-500" />
           <span className="font-bold text-lg text-slate-200">Iboy<span className="text-cyan-400">Industries</span></span>
        </div>

        <div className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} IboyIndustries. All rights reserved.
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Privacy</a>
          <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Terms</a>
          <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;