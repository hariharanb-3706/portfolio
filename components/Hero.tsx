
import React, { useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section ref={targetRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-50 rounded-full blur-3xl opacity-60"
      ></motion.div>
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-60"
      ></motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wide text-indigo-600 uppercase bg-indigo-50 rounded-full">
          HARIHARAN B • Service Delivery Manager
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-900 mb-6">
          Crafting Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-600">Excellence</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
          I'm <strong>HARIHARAN B</strong>, a Service Delivery Manager & Full Stack Developer specializing in high-performance web systems and exceptional user experiences.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="group flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 w-full sm:w-auto"
          >
            View Portfolio
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center px-8 py-4 text-lg font-bold text-slate-900 border-2 border-slate-100 rounded-xl hover:bg-slate-50 transition-all w-full sm:w-auto"
          >
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ opacity }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 float-animation"
      >
        <ChevronDown size={32} className="text-slate-300" />
      </motion.div>
    </section>
  );
};

export default Hero;
