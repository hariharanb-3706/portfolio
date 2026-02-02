
import React from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="scroll-mt-32">
      <div className="max-w-3xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-16 flex items-center justify-center gap-3"
        >
          <Briefcase className="text-indigo-600" />
          Professional Experience
        </motion.h2>

        <div className="relative space-y-12">
          {/* Vertical Line Animation */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[7px] md:left-[11px] top-0 w-[2px] bg-slate-100 z-0"
          />

          {EXPERIENCE.map((item, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-8 md:pl-12 pb-12 last:pb-0 z-10"
            >
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (index * 0.2), type: "spring", stiffness: 200 }}
                className="absolute left-0 top-1 w-4 h-4 md:w-6 md:h-6 rounded-full bg-white border-4 border-indigo-600 shadow-lg shadow-indigo-100"
              ></motion.div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">{item.role}</h3>
                  <p className="text-indigo-600 font-bold">{item.company}</p>
                </div>
              </div>
              
              <p className="text-slate-600 mb-6 leading-relaxed">
                {item.description}
              </p>
              
              <ul className="space-y-3">
                {item.highlights.map((highlight, idx) => (
                  <motion.li 
                    key={idx} 
                    className="flex items-start gap-3 text-sm text-slate-500"
                  >
                    <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>{highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
