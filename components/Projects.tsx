
import React from 'react';
import { ExternalLink, Github, Code } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const projectVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="projects" className="scroll-mt-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
      >
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <Code className="text-indigo-600" />
            Selected Projects
          </h2>
          <p className="text-slate-600">
            A curation of my most impactful projects. Each represents a unique challenge solved through thoughtful engineering.
          </p>
        </div>
        <a href="#" className="text-indigo-600 font-bold hover:underline decoration-2 underline-offset-4 transition-all">
          View all projects on GitHub →
        </a>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {PROJECTS.map((project) => (
          <motion.div 
            key={project.id} 
            variants={projectVariants}
            className="group relative bg-[#F9FAFB] rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Image Container with Status Badge */}
            <div className="relative h-64 overflow-hidden bg-slate-200">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {project.status && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 text-[11px] font-bold bg-slate-200/80 backdrop-blur-md text-slate-700 rounded-lg shadow-sm">
                    {project.status}
                  </span>
                </div>
              )}
              {/* Optional Quick Link Icon */}
              <div className="absolute top-4 left-4">
                <div className="p-2 bg-white/30 backdrop-blur-md rounded-lg text-white border border-white/20">
                  <ExternalLink size={16} />
                </div>
              </div>
            </div>

            {/* Content Container - Replicating Screenshot Layout */}
            <div className="p-8 flex-grow flex flex-col">
              <h3 className="text-2xl font-bold mb-3 text-[#00897B] group-hover:text-[#00796B] transition-colors">
                {project.title}
              </h3>
              
              {project.category && (
                <div className="mb-6">
                  <span className="px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 rounded-md">
                    {project.category}
                  </span>
                </div>
              )}

              <p className="text-[15px] text-slate-500 leading-relaxed mb-8">
                {project.description}
              </p>

              {/* Technology Tags - Gray Pills Style */}
              <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                {project.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-[#E5E7EB] rounded-md">
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="px-3 py-1.5 text-xs font-bold text-slate-600 bg-[#E5E7EB] rounded-md">
                    +{project.tags.length - 4} more
                  </span>
                )}
              </div>

              {/* View Details Link at Bottom */}
              <div className="pt-6 border-t border-slate-200">
                <a 
                  href={project.links.demo || '#'} 
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#00897B] transition-colors"
                >
                  Click to view details
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;