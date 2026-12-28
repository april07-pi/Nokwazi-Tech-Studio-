import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, ExternalLink, Globe, Layout, Calendar, Heart, 
  X, Check, Sparkles, Smartphone, Code2, Flame 
} from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data';
import { PortfolioItem } from '../types';

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const categories = ['All', ...Array.from(new Set(PORTFOLIO_PROJECTS.map(p => p.category)))];

  const filteredProjects = activeFilter === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto" id="portfolio-section">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-purple-400">Our Handcrafted Works</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3">
          Sleek Web Projects Built For Growth
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 font-sans font-light">
          Explore a showcase of our high-performance client deployments across South Africa. Each system is engineered for speed, mobile fluidity, and security.
        </p>
        <div className="h-1.5 w-16 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full" />
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 justify-center mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === cat
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                : 'bg-white/[0.02] text-slate-400 hover:bg-white/5 hover:text-white border border-white/5'
            }`}
            id={`port-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
          >
            {cat === 'All' ? 'All Deliveries' : cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            onClick={() => setSelectedProject(project)}
            className="group cursor-pointer glass-card rounded-3xl border border-white/5 overflow-hidden flex flex-col justify-between"
            id={`project-card-${project.id}`}
          >
            {/* Project visual banner */}
            <div className={`h-64 bg-gradient-to-br ${project.bgGradient} p-8 flex flex-col justify-between relative overflow-hidden`}>
              {/* Decorative grid pattern in card */}
              <div className="absolute inset-0 tech-grid opacity-20 pointer-events-none" />
              
              {/* Card Header stats */}
              <div className="flex justify-between items-start z-10">
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-mono font-semibold text-white tracking-wider">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-slate-400 font-semibold bg-slate-950/40 py-1 px-3 rounded-full backdrop-blur-md">
                  {project.year}
                </span>
              </div>

              {/* Central Abstract Mockup */}
              <div className="w-full flex justify-center items-center py-4 select-none opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
                <div className="glass-card px-5 py-3 rounded-xl border border-white/20 shadow-2xl shadow-slate-950 flex gap-3 items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-[10px] font-mono text-slate-400 pl-2">
                    {project.link ? project.link.replace(/^https?:\/\/(www\.)?/, '') : `${project.id}.nokwazi.tech`}
                  </span>
                </div>
              </div>

              {/* Card Footer tags */}
              <div className="flex justify-between items-center z-10">
                <span className="text-xs font-display text-purple-200 font-bold block">{project.client}</span>
                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-md text-white border border-white/15 group-hover:bg-purple-600 transition-colors duration-300">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Information panel */}
            <div className="p-6 md:p-8">
              <h3 className="font-display font-extrabold text-xl text-white group-hover:text-purple-300 transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mt-2.5 font-light">
                {project.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mt-5">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-slate-400">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Detail Drawer/Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
            id="portfolio-modal"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="glass-card max-w-2xl w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all z-20 cursor-pointer"
                id="close-portfolio-modal"
                aria-label="Close project modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Graphic Header */}
              <div className={`h-48 bg-gradient-to-br ${selectedProject.bgGradient} p-8 flex flex-col justify-end relative`}>
                <div className="absolute inset-0 tech-grid opacity-15" />
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white tracking-wider w-fit mb-3">
                  {selectedProject.category}
                </span>
                <h3 className="font-display font-extrabold text-2xl text-white">{selectedProject.title}</h3>
              </div>

              {/* Content description */}
              <div className="p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">Project Retrospective</h4>
                  <p className="text-slate-300 text-sm leading-relaxed font-light">
                    This custom deployment was optimized according to strict South African core web speed standards. Nokwazi Tech Studio handled the complete architectural blueprinting, layout design, frontend coding, local payment processing gateways, and DNS connections.
                  </p>
                </div>

                {/* Project Specs */}
                <div className="grid grid-cols-2 gap-4 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block">End Client</span>
                    <span className="text-xs text-white font-semibold font-display">{selectedProject.client}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block">Completed</span>
                    <span className="text-xs text-white font-semibold font-display">{selectedProject.year}</span>
                  </div>
                </div>

                {/* Core Optimization Index */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Lighthouse Performance Benchmarks</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-white/[0.01] rounded-xl border border-white/5 flex flex-col items-center">
                      <span className="text-xs font-mono text-green-400 font-bold block">100 / 100</span>
                      <span className="text-[9px] text-slate-500 font-sans mt-0.5">Core Web Vitals</span>
                    </div>
                    <div className="p-3 bg-white/[0.01] rounded-xl border border-white/5 flex flex-col items-center">
                      <span className="text-xs font-mono text-green-400 font-bold block">99 / 100</span>
                      <span className="text-[9px] text-slate-500 font-sans mt-0.5">SEO Index</span>
                    </div>
                    <div className="p-3 bg-white/[0.01] rounded-xl border border-white/5 flex flex-col items-center">
                      <span className="text-xs font-mono text-green-400 font-bold block">100%</span>
                      <span className="text-[9px] text-slate-500 font-sans mt-0.5">Fluid Responsive</span>
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="flex flex-wrap gap-2 justify-end pt-4 border-t border-white/5">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-semibold text-xs border border-white/5 cursor-pointer"
                  >
                    Close Showcase
                  </button>
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-md cursor-pointer"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <a
                    href="mailto:nokwazitechstudio@gmail.com"
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs transition-all shadow-md cursor-pointer"
                  >
                    <span>Enquire Similar Tech</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
