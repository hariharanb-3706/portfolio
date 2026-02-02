
import React, { useRef } from 'react';
import { User, Target, Zap } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  return (
    <section id="about" ref={sectionRef} className="scroll-mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Profile Image Container */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative order-2 lg:order-1"
        >
          {/* Decorative frame elements */}
          <div className="absolute -inset-4 border-2 border-indigo-100 rounded-[2rem] bg-indigo-50/30 -z-10 transform translate-x-2 translate-y-2"></div>
          
          <div className="relative overflow-hidden rounded-2xl bg-white aspect-[4/5] z-10 shadow-2xl shadow-indigo-100 border-4 border-white">
            <img 
              src="/image.jpeg" 
              alt="Professional Portrait" 
              className="w-full h-full object-cover transition duration-1000 hover:scale-105"
            />
          </div>
          
          {/* Floating badge for added professionalism */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="absolute -bottom-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                <Target size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Current Role</p>
                <p className="text-sm font-bold text-slate-900">Service Delivery Manager</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Content Side */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="order-1 lg:order-2"
        >
          <motion.div variants={itemVariants} className="flex flex-col gap-1 mb-10 items-start">
            <div className="flex items-center gap-2 text-indigo-600 mb-1">
              <User size={20} />
              <span className="text-sm font-bold uppercase tracking-[0.2em]">About</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight uppercase leading-none">
              HARIHARAN B
            </h2>
            <div className="w-20 h-1.5 bg-indigo-600 mt-4 rounded-full"></div>
          </motion.div>
          
          <motion.p variants={itemVariants} className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
            I am a dedicated Service Delivery Manager and Full Stack Developer with a passion for driving operational excellence and building impactful digital solutions. My approach combines strategic management with hands-on technical expertise.
          </motion.p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div variants={itemVariants} className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center bg-indigo-50 text-indigo-600 rounded-xl mb-6 shadow-sm">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">My Mission</h3>
              <p className="text-slate-500 leading-relaxed text-sm">To deliver seamless IT services and build high-quality software that solves complex business challenges efficiently.</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center bg-emerald-50 text-emerald-600 rounded-xl mb-6 shadow-sm">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">My Process</h3>
              <p className="text-slate-500 leading-relaxed text-sm">A blend of agile methodologies, client-centric communication, and robust technical standards for every project.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
