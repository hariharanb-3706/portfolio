
import React from 'react';
import { HashRouter as Router } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-indigo-500 selection:text-white overflow-x-hidden bg-white text-slate-900">
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-indigo-600 z-[60] origin-left"
          style={{ scaleX }}
        />
        <Header />
        <main className="flex-grow">
          <Hero />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32 py-32">
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Contact />
          </div>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
