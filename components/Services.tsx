import React from 'react';
import { motion } from 'framer-motion';
import { Network, ShieldCheck, Smartphone, Printer, ArrowRight } from 'lucide-react';

const servicesData = [
  {
    id: 1,
    title: 'Fiber Optic Solutions',
    desc: 'End-to-end fiber infrastructure. We handle splicing, termination, testing, and emergency repairs with industrial precision.',
    icon: Network,
    color: 'text-cyan-400',
    borderColor: 'group-hover:border-cyan-500',
    glow: 'group-hover:shadow-cyan-500/20'
  },
  {
    id: 2,
    title: 'Security Systems',
    desc: 'State-of-the-art CCTV and biometric access control installation. Protect your assets with 24/7 reliability.',
    icon: ShieldCheck,
    color: 'text-emerald-400',
    borderColor: 'group-hover:border-emerald-500',
    glow: 'group-hover:shadow-emerald-500/20'
  },
  {
    id: 3,
    title: 'Device Repair Center',
    desc: 'Micro-soldering and component-level diagnostics for phones, laptops, and consoles. If it runs power, we can fix it.',
    icon: Smartphone,
    color: 'text-amber-500',
    borderColor: 'group-hover:border-amber-500',
    glow: 'group-hover:shadow-amber-500/20'
  },
  {
    id: 4,
    title: '3D Printing Lab',
    desc: 'Rapid prototyping and custom parts manufacturing. High-resolution resin and filament printing for specialized needs.',
    icon: Printer,
    color: 'text-purple-400',
    borderColor: 'group-hover:border-purple-500',
    glow: 'group-hover:shadow-purple-500/20'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Our Core <span className="text-cyan-400">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            We deliver technology solutions that drive efficiency and security.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8"
        >
          {servicesData.map((service) => (
            <motion.div 
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className={`group relative bg-slate-800/40 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 transition-all duration-300 ${service.borderColor} hover:shadow-2xl ${service.glow}`}
            >
              <div className={`w-14 h-14 rounded-xl bg-slate-900 flex items-center justify-center mb-6 border border-slate-700 ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              
              <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              
              <div className="absolute bottom-8 left-8">
                <a href="#" className="flex items-center text-sm font-semibold text-slate-300 hover:text-cyan-400 transition-colors group/link">
                  Learn more 
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
              <div className="h-6"></div> {/* Spacer for absolute positioning */}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;