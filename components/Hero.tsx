import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Cpu } from 'lucide-react';

const services = [
  "Fiber Optic Networks",
  "Advanced Security",
  "Precision Repairs",
  "3D Prototyping"
];

const Hero: React.FC = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentService = services[textIndex];
    const typeSpeed = isDeleting ? 50 : 100;
    const deleteSpeed = 2000; // Pause before deleting

    const handleTyping = () => {
      if (!isDeleting && displayedText !== currentService) {
        setDisplayedText(currentService.substring(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText === currentService) {
        // Pause at end of word
        setTimeout(() => setIsDeleting(true), deleteSpeed);
      } else if (isDeleting && displayedText !== '') {
        setDisplayedText(currentService.substring(0, displayedText.length - 1));
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % services.length);
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, textIndex]);

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              Operational & Ready to Deploy
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              Empowering Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-500">
                Digital World
              </span>
            </h1>
            
            <div className="h-20 mb-6">
               <p className="text-xl md:text-2xl text-slate-400 font-mono">
                We specialize in <br className="md:hidden"/>
                <span className="text-cyan-300 font-bold border-r-4 border-amber-500 pr-2">
                  {displayedText}
                </span>
              </p>
            </div>

            <p className="text-lg text-slate-400 mb-8 max-w-lg leading-relaxed">
              From industrial-grade fiber installation to component-level board repair. IboyIndustries brings enterprise reliability to your doorstep.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#services"
                className="inline-flex justify-center items-center px-8 py-4 text-base font-bold rounded-xl text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-lg shadow-cyan-500/25 transition-all hover:scale-105"
              >
                Explore Services
              </a>
              <a 
                href="#contact"
                className="inline-flex justify-center items-center px-8 py-4 text-base font-bold rounded-xl text-slate-300 bg-slate-800/50 border border-slate-700 hover:bg-slate-800 hover:text-white transition-all group"
              >
                Consult Now
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Abstract Tech Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Rotating Rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] border border-slate-800 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] border border-slate-700/50 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute w-[200px] h-[200px] md:w-[300px] md:h-[300px] border-2 border-dashed border-cyan-500/20 rounded-full animate-[spin_10s_linear_infinite]" />
            </div>

            {/* Central Badge */}
            <div className="relative bg-slate-900 p-8 rounded-3xl border border-slate-700 shadow-2xl shadow-cyan-900/50 backdrop-blur-xl z-10">
              <Cpu className="w-24 h-24 text-cyan-400 mb-4 mx-auto" strokeWidth={1} />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">System Status</div>
                <div className="text-emerald-400 font-mono text-sm mt-1">● ALL SYSTEMS GO</div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-1/4 right-10 bg-slate-800/90 p-4 rounded-xl border border-amber-500/30 backdrop-blur-md shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 bg-amber-500 rounded-full" />
                <span className="text-sm font-mono text-amber-200">Repair Queue: Active</span>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 left-0 bg-slate-800/90 p-4 rounded-xl border border-cyan-500/30 backdrop-blur-md shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 bg-cyan-500 rounded-full animate-pulse" />
                <span className="text-sm font-mono text-cyan-200">Fiber Link: Stable</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;