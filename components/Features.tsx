import React from 'react';
import { motion } from 'framer-motion';
import { Zap, BadgeCheck, Wrench } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute left-0 top-1/3 w-1/2 h-1/2 bg-cyan-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why <span className="text-amber-500">IboyIndustries</span>?
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              In a world where downtime equals lost revenue, you need a partner who responds fast and fixes it right the first time. We combine industrial discipline with modern tech expertise.
            </p>
            
            <ul className="space-y-8">
              {[
                { 
                  icon: Zap, 
                  title: "Rapid Response", 
                  text: "Emergency support available for critical fiber breaks and security failures." 
                },
                { 
                  icon: BadgeCheck, 
                  title: "Certified Technicians", 
                  text: "Our team holds industry-standard certifications for network cabling and electronics repair." 
                },
                { 
                  icon: Wrench, 
                  title: "High-Tech Equipment", 
                  text: "We use top-tier fusion splicers, diagnostic oscilloscopes, and industrial 3D printers." 
                }
              ].map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-slate-800 border border-slate-700 text-amber-500">
                      <item.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <p className="mt-1 text-slate-400 text-sm">{item.text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Visual Image/Card */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-amber-500 rounded-3xl blur-lg opacity-30 transform rotate-3"></div>
            <div className="relative bg-slate-800 rounded-3xl border border-slate-700 p-2 overflow-hidden shadow-2xl">
              <div className="bg-slate-900 rounded-2xl h-[400px] w-full flex flex-col items-center justify-center relative overflow-hidden group">
                 {/* Decorative Grid */}
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />
                 
                 <div className="relative z-10 text-center p-6">
                    <div className="text-6xl font-black text-slate-800 bg-clip-text text-transparent bg-gradient-to-b from-slate-700 to-slate-800 select-none absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 scale-150 z-0 opacity-20">
                      IBOY
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Engineering Excellence</h3>
                    <p className="text-cyan-400 font-mono text-sm relative z-10">EST. 2024</p>
                 </div>

                 {/* Simulated 'Scanning' Effect */}
                 <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.5)] animate-[scan_3s_linear_infinite]" />
              </div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-xl flex flex-col items-center">
              <span className="text-3xl font-bold text-white">500+</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider">Repairs Done</span>
            </div>
            <div className="absolute -top-6 -right-6 bg-slate-900 border border-slate-700 p-4 rounded-xl shadow-xl flex flex-col items-center">
              <span className="text-3xl font-bold text-white">99%</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider">Uptime</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;