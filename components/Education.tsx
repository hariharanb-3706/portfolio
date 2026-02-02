
import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { EDUCATION } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="scroll-mt-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
          <GraduationCap className="text-indigo-600" />
          Education & Certifications
        </h2>
        <p className="text-slate-500">Academic background and lifelong learning.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {EDUCATION.map((edu, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="p-8 bg-white rounded-3xl border border-slate-100 flex gap-6 hover:shadow-xl hover:border-indigo-100 transition-all duration-300"
          >
            <div className="hidden sm:flex shrink-0 w-16 h-16 items-center justify-center bg-indigo-50 text-indigo-600 rounded-2xl shadow-inner">
              <Award size={32} />
            </div>
            <div>
              <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{edu.period}</span>
              <h3 className="text-xl font-bold mt-1 mb-2 text-slate-900">{edu.institution}</h3>
              <p className="text-slate-700 font-semibold mb-3">{edu.degree}</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                {edu.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
