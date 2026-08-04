import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, Layout, Server, Database, Brain, Cloud, Percent, Library, Network, Search, X, HelpCircle, Terminal, Sparkles } from 'lucide-react';
import BorderGlow from './BorderGlow';
import { SKILLS } from '../data';

const CATEGORIES = [
  { id: 'all', label: 'All Stack', icon: Code },
  { id: 'languages', label: 'Languages', icon: Code },
  { id: 'core-cs', label: 'Core CS', icon: Database },
  { id: 'ai-ml-core', label: 'AI / ML Core', icon: Brain },
  { id: 'tools-frameworks', label: 'Tools & Frameworks', icon: Library },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredSkills = SKILLS.filter((skill) => {
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    const matchesQuery = searchQuery === '' ||
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesQuery;
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Ambient glowing backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-transparent rounded-full blur-[140px] pointer-events-none" />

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
            <span>CORE COMPETENCY MATRIX</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white dark:text-white light:text-zinc-900 tracking-tight"
          >
            Technical Skill <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">Ecosystem</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mt-5 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8 max-w-4xl mx-auto">
          {CATEGORIES.map((cat) => {
            const CatIcon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider cursor-pointer transition-all ${isActive
                    ? 'bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-400 text-black shadow-[0_0_20px_rgba(34,211,238,0.35)] scale-105'
                    : 'bg-[#0e1117]/80 dark:bg-[#0e1117]/80 light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 text-zinc-400 dark:text-zinc-400 light:text-zinc-700 hover:text-white dark:hover:text-white light:hover:text-cyan-700 hover:border-cyan-500/30'
                  }`}
              >
                <CatIcon className="w-4 h-4" />
                <span>{cat.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Terminal Query Search Bar */}
        <div className="max-w-xl mx-auto mb-12 px-2 relative">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-500" />

            <div className="relative bg-[#0e1117] dark:bg-[#0e1117] light:bg-white rounded-2xl p-1.5 flex items-center border border-white/10 dark:border-white/10 light:border-zinc-300 shadow-xl">
              <div className="pl-3.5 pr-2 flex items-center gap-1.5 font-mono text-xs text-cyan-400 font-bold select-none border-r border-white/10 pr-3 mr-2">
                <Terminal className="w-4 h-4 text-purple-400" />
                <span className="hidden sm:inline">query:</span>
              </div>

              <Search className="w-4 h-4 text-zinc-500 mr-2 flex-shrink-0" />

              <input
                type="text"
                placeholder="Search skills (e.g. Python, PyTorch, Operating Systems)..."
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
                Found {filteredSkills.length} {filteredSkills.length === 1 ? 'skill' : 'skills'} matching "{searchQuery}"
              </span>
            </motion.div>
          )}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="h-full"
                >
                  <BorderGlow
                    edgeSensitivity={30}
                    glowColor="40 80 80"
                    backgroundColor="#0e1117"
                    borderRadius={16}
                    glowRadius={40}
                    glowIntensity={1.7}
                    coneSpread={25}
                    animated={true}
                    colors={['#c084fc', '#f472b6', '#38bdf8']}
                    className="h-full w-full"
                  >
                  <div className="p-5 flex items-center justify-between group cursor-default select-none h-full">
                  <div className="flex items-center gap-3.5">
                    <div className="relative flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    </div>
                    <span className="font-display font-bold text-sm sm:text-base text-zinc-100 dark:text-zinc-100 light:text-zinc-900 group-hover:text-cyan-300 transition-colors duration-300">
                      {skill.name}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-400 light:text-zinc-600 tracking-wider uppercase bg-zinc-950/80 dark:bg-zinc-950/80 light:bg-zinc-100 px-3 py-1 rounded-lg border border-white/5 dark:border-white/5 light:border-zinc-300 group-hover:border-cyan-500/40 group-hover:text-cyan-300 transition-all duration-300 font-semibold">
                    {skill.category.replace('-', ' ')}
                  </span>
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
                className="col-span-full py-16 px-6 text-center border border-dashed border-white/10 dark:border-white/10 light:border-zinc-300 bg-[#0e1117]/40 rounded-2xl max-w-lg mx-auto w-full"
              >
                <HelpCircle className="w-12 h-12 text-zinc-500 mx-auto mb-4 animate-pulse" />
                <p className="text-zinc-300 dark:text-zinc-300 light:text-zinc-700 text-base font-sans mb-6">
                  No matching skills found for &ldquo;<span className="text-cyan-400 font-semibold">{searchQuery}</span>&rdquo;
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                  className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-purple-400 text-black rounded-full text-xs font-mono font-bold tracking-wider hover:opacity-90 transition-all cursor-pointer shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                >
                  RESET FILTERS
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
