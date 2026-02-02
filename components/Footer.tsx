
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-12 border-t border-slate-100 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="mb-8">
          <a href="#" className="text-2xl font-bold tracking-tighter text-indigo-600">
            HARIHARAN<span className="text-slate-900"> B</span>
          </a>
        </div>
        <p className="text-slate-500 text-sm font-medium">
          &copy; {currentYear} HARIHARAN B. Designed with precision and crafted with care.
        </p>
        <div className="mt-4 flex justify-center space-x-6 text-sm text-slate-400 font-medium">
          <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
