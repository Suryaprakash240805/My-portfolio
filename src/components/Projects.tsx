import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Filter, HelpCircle, Layers, X, Search, Terminal, Sparkles, Cpu, ArrowUpRight } from 'lucide-react';
import BorderGlow from './BorderGlow';
import { PROJECTS } from '../data';
import { ProjectItem } from '../types';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'core', label: 'Systems Core' },
  { id: 'ai', label: 'AI Solutions' },
  { id: 'cloud', label: 'Cloud Infrastructure' },
  { id: 'web', label: 'UX Lab' },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
    const matchesQuery = searchQuery === '' ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.longDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesQuery;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-100 border border-cyan-500/20 text-cyan-400 dark:text-cyan-400 light:text-cyan-700 font-mono text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>PRODUCTION SYSTEM CATALOG</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white dark:text-white light:text-zinc-900 tracking-tight"
          >
            Featured <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">Systems Engineering</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mt-5 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8 max-w-4xl mx-auto">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`px-5 py-3 rounded-xl text-xs font-mono font-bold tracking-wider cursor-pointer uppercase transition-all ${isActive
                    ? 'bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-400 text-black shadow-[0_0_20px_rgba(34,211,238,0.35)] scale-105'
                    : 'bg-[#0e1117]/80 dark:bg-[#0e1117]/80 light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 text-zinc-400 dark:text-zinc-400 light:text-zinc-700 hover:text-white dark:hover:text-white light:hover:text-cyan-700 hover:border-cyan-500/30'
                  }`}
              >
                {cat.label}
              </motion.button>
            );
          })}
        </div>

        {/* Terminal Query Search Bar */}
        <div className="max-w-xl mx-auto mb-12 px-2 relative">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-500" />

            <div className="relative bg-[#0e1117] dark:bg-[#0e1117] light:bg-white rounded-2xl p-1.5 flex items-center border border-white/10 dark:border-white/10 light:border-zinc-300 shadow-xl">
              <div className="pl-3.5 pr-2 flex items-center gap-1.5 font-mono text-xs text-cyan-400 font-bold select-none border-r border-white/10 mr-2">
                <Terminal className="w-4 h-4 text-purple-400" />
                <span className="hidden sm:inline">filter:</span>
              </div>

              <Search className="w-4 h-4 text-zinc-500 mr-2 flex-shrink-0" />

              <input
                type="text"
                placeholder="Search technologies or keywords (e.g. PyTorch, FastAPI, Python)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2 bg-transparent text-xs sm:text-sm text-white dark:text-white light:text-zinc-900 placeholder-zinc-500 outline-none font-mono pr-8"
              />

              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer mr-2"
                  title="Clear Search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {searchQuery && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mt-3"
            >
              <span className="font-mono text-[11px] text-cyan-300 dark:text-cyan-300 light:text-cyan-700 bg-cyan-950/40 dark:bg-cyan-950/40 light:bg-cyan-50 px-4 py-1.5 rounded-full border border-cyan-500/30 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Found {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} matching "{searchQuery}"
              </span>
            </motion.div>
          )}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45 }}
                  whileHover={{ y: -8 }}
                  className="h-full cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <BorderGlow
                    edgeSensitivity={30}
                    glowColor="40 80 80"
                    backgroundColor="#0e1117"
                    borderRadius={24}
                    glowRadius={40}
                    glowIntensity={1.7}
                    coneSpread={25}
                    animated={true}
                    colors={['#c084fc', '#f472b6', '#38bdf8']}
                    className="h-full w-full"
                  >
                  <div className="relative group flex flex-col justify-between overflow-hidden select-none h-full min-h-[480px]">
                  {/* Image Container with Hover Zoom and Telemetry Overlay */}
                  <div className="relative h-60 overflow-hidden border-b border-white/10 dark:border-white/10 light:border-zinc-200">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[85%] group-hover:brightness-100"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e1117] via-transparent to-black/30 opacity-80 group-hover:opacity-60 transition-opacity" />

                    {/* Category Overlay Pill */}
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-black/80 dark:bg-black/80 light:bg-white/90 backdrop-blur-md rounded-full font-mono text-[10px] text-cyan-300 dark:text-cyan-300 light:text-cyan-700 font-bold tracking-wider uppercase border border-cyan-500/30 shadow-lg">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{project.category}</span>
                    </span>

                    {/* Hover indicator icon top right */}
                    <span className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/60 dark:bg-black/60 light:bg-white/80 backdrop-blur-md flex items-center justify-center text-zinc-300 group-hover:text-cyan-400 group-hover:bg-cyan-950/80 border border-white/10 transition-all">
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>

                  {/* Card Content block */}
                  <div className="p-7 space-y-5 flex-grow flex flex-col justify-between relative z-10">
                    <div className="space-y-3">
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white dark:text-white light:text-zinc-900 group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                        <span>{project.title}</span>
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-zinc-400 dark:text-zinc-400 light:text-zinc-600 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Technology details tags list */}
                    <div className="space-y-5 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="font-mono text-[10px] text-zinc-300 dark:text-zinc-300 light:text-zinc-700 bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-zinc-100 border border-white/5 dark:border-white/5 light:border-zinc-300 px-3 py-1 rounded-lg font-medium group-hover:border-cyan-500/30 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="font-mono text-[10px] text-cyan-400 border border-cyan-500/30 bg-cyan-950/30 px-2.5 py-1 rounded-lg font-bold">
                            +{project.technologies.length - 4} More
                          </span>
                        )}
                      </div>

                      {/* Action trigger tags */}
                      <div className="flex items-center justify-between border-t border-white/10 dark:border-white/10 light:border-zinc-200 pt-4 cursor-pointer">
                        <span className="font-mono text-[11px] text-cyan-400 tracking-wider uppercase font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                          <span>Read Build Specs</span>
                          <span>&rarr;</span>
                        </span>

                        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-xl bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-zinc-100 border border-white/5 hover:border-cyan-500/40 text-zinc-400 hover:text-cyan-400 transition-all shadow-sm"
                            title="View Source on GitHub"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="p-2 rounded-xl bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-zinc-100 border border-white/5 hover:border-cyan-500/40 text-zinc-400 hover:text-cyan-400 transition-all shadow-sm"
                              title="Visit Live Architecture"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  </div>
                  </BorderGlow>
                </motion.div>
              ))
            ) : (
              <motion.div
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full py-20 px-6 text-center border border-dashed border-white/10 dark:border-white/10 light:border-zinc-300 bg-[#0e1117]/40 rounded-3xl max-w-lg mx-auto w-full"
              >
                <HelpCircle className="w-12 h-12 text-zinc-500 mx-auto mb-4 animate-pulse" />
                <p className="text-zinc-300 dark:text-zinc-300 light:text-zinc-700 text-base font-sans mb-6">
                  No matching projects found for &ldquo;<span className="text-cyan-400 font-semibold">{searchQuery}</span>&rdquo;
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 text-black rounded-full text-xs font-mono font-bold tracking-wider hover:opacity-90 transition-all cursor-pointer shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                >
                  RESET FILTERS
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Specifications Expandable Overlay Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-[#060608]/90 backdrop-blur-[16px]"
              />

              {/* Specification modal content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative max-w-3xl w-full rounded-3xl overflow-hidden glass-panel bg-[#0e1117] dark:bg-[#0e1117] light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 shadow-[0_30px_100px_rgba(0,0,0,0.8)] z-10 p-7 sm:p-10 max-h-[90vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2.5 rounded-full bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-zinc-100 border border-white/10 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Close Specifications"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-7">
                  {/* Category Label */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>{selectedProject.category} SPECIFICATIONS</span>
                  </div>

                  {/* Title & Stats */}
                  <div className="space-y-3">
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-white dark:text-white light:text-zinc-900">
                      {selectedProject.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-zinc-300 dark:text-zinc-300 light:text-zinc-700 leading-relaxed font-normal">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Direct Architectural Outcomes Bullet Catalog */}
                  <div className="space-y-4 bg-zinc-950/60 dark:bg-zinc-950/60 light:bg-zinc-50 p-6 rounded-2xl border border-white/5 dark:border-white/5 light:border-zinc-200">
                    <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest font-bold block flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      Architectural Outcomes &amp; Impact Metrics
                    </span>
                    <ul className="space-y-3">
                      {selectedProject.achievements.map((item, index) => (
                        <li
                          key={index}
                          className="font-sans text-xs sm:text-sm text-zinc-200 dark:text-zinc-200 light:text-zinc-700 flex items-start gap-3 leading-relaxed"
                        >
                          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] mt-1.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Complete Tech Stack Grid */}
                  <div className="space-y-3 border-t border-white/10 dark:border-white/10 light:border-zinc-200 pt-6">
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-400 light:text-zinc-600 uppercase tracking-widest font-bold block">
                      Target Technologies Mesh
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="font-mono text-xs text-cyan-300 dark:text-cyan-300 light:text-cyan-700 bg-cyan-950/30 dark:bg-cyan-950/20 light:bg-cyan-50 border border-cyan-500/30 px-3.5 py-1.5 rounded-xl font-bold shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Button Routing Links */}
                  <div className="flex flex-wrap items-center justify-end gap-4 pt-6 border-t border-white/10 dark:border-white/10 light:border-zinc-200">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 px-6 py-3 rounded-full font-display text-xs font-bold tracking-wider text-white dark:text-white light:text-zinc-900 bg-zinc-900 dark:bg-zinc-900 light:bg-zinc-100 border border-white/10 hover:bg-zinc-800 transition-all text-center shadow-md uppercase"
                    >
                      <Github className="w-4 h-4" />
                      GitHub Source
                    </a>
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2.5 px-6 py-3 rounded-full font-display text-xs font-bold tracking-wider text-black bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all text-center shadow-md uppercase scale-105"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Deployment
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
