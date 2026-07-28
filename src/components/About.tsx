import { useRef } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Cpu, Zap, HeartHandshake, Terminal, Activity, Sparkles, CheckCircle2 } from 'lucide-react';
import { GlobalSpotlight, ParticleCard } from './MagicBento';
import { PERSONAL_INFO, STATISTICS } from '../data';

const STRENGTHS = [
  {
    icon: Cpu,
    title: "Deep Learning & AI Specialist",
    desc: "Formulating deep neural architectures, PyTorch training pipelines, and custom Transformer / CNN fine-tuning setups."
  },
  {
    icon: Zap,
    title: "Geospatial Data Engineering",
    desc: "Synthesizing spatial raster feeds (Sentinel-2) with FastAPI high-velocity handlers, GeoPandas, and Leaflet canvas layers."
  },
  {
    icon: ShieldCheck,
    title: "Algorithmic Problem Solving",
    desc: "Rigorous daily optimization of Data Structures & Algorithms (DSA), ensuring flat scaling curves and minimal memory complexity."
  },
  {
    icon: HeartHandshake,
    title: "Continuous Learner & Researcher",
    desc: "Highly disciplined individual driven by a research-oriented state of mind, tracking state-of-the-art computational papers."
  }
];

export default function About() {
  const sectionRef = useRef(null);

  return (
    <section id="about" className="py-24 relative overflow-hidden bento-section" ref={sectionRef}>
      <GlobalSpotlight gridRef={sectionRef} spotlightRadius={400} glowColor="132, 0, 255" />
      {/* Ambient background glows */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-100 border border-cyan-500/20 text-cyan-400 dark:text-cyan-400 light:text-cyan-700 font-mono text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>CORE PROFILE & SPECIFICATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white dark:text-white light:text-zinc-900 tracking-tight"
          >
            About Me &amp; <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Impact Catalog</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mt-5 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Summary & Objective */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Main AI Profile Terminal Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent dark:from-white/10 dark:to-transparent light:from-black/10 light:to-transparent shadow-xl overflow-visible group"
            >
              <ParticleCard className="h-full w-full rounded-[14px]">
                <div className="bg-[#0e1117]/90 dark:bg-[#0e1117]/90 light:bg-white/95 p-6 sm:p-8 rounded-[14px] space-y-6 relative">
                
                {/* Terminal Window Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/5 dark:border-white/5 light:border-zinc-200 font-mono text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                    <span className="ml-2 text-cyan-400 font-bold">sys://profile/overview.md</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                    <Activity className="w-3.5 h-3.5 animate-pulse" />
                    <span>ONLINE</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white dark:text-white light:text-zinc-900 flex items-center gap-2">
                    <span>Professional Journey &amp; Vision</span>
                    <Sparkles className="w-5 h-5 text-cyan-400 inline" />
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-zinc-300 dark:text-zinc-300 light:text-zinc-700 leading-relaxed font-normal">
                    {PERSONAL_INFO.summary}
                  </p>
                </div>

                <div className="border-t border-zinc-800/80 dark:border-zinc-800/80 light:border-zinc-200 pt-6 rounded-xl bg-gradient-to-r from-cyan-950/20 to-purple-950/20 dark:from-cyan-950/20 dark:to-purple-950/20 light:from-cyan-50 light:to-purple-50 p-4 border border-cyan-500/20">
                  <div className="flex items-center gap-2 mb-2 font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Hiring &amp; Research Objective</span>
                  </div>
                  <p className="font-sans text-sm italic text-zinc-300 dark:text-zinc-300 light:text-zinc-700 leading-relaxed pl-6 border-l-2 border-cyan-400/60">
                    &ldquo;{PERSONAL_INFO.objective}&rdquo;
                  </p>
                </div>
              </div>
              </ParticleCard>
            </motion.div>

            {/* Strengths Grid */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pl-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                <h4 className="font-mono text-xs font-bold text-zinc-400 uppercase tracking-widest">
                  Operational &amp; Technical Strengths
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STRENGTHS.map((strength, idx) => {
                  const IconComp = strength.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="group"
                    >
                      <ParticleCard className="h-full glass-card-hover p-5 rounded-2xl bg-[#0e1117]/60 dark:bg-[#0e1117]/60 light:bg-white/90 border border-white/5 dark:border-white/5 light:border-zinc-200 flex gap-4 shadow-md">
                        <div className="flex-shrink-0">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400 transition-all duration-300 shadow-inner">
                          <IconComp className="w-5 h-5 text-cyan-400" />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <h5 className="font-display font-bold text-sm text-white dark:text-white light:text-zinc-900 group-hover:text-cyan-300 transition-colors">
                          {strength.title}
                        </h5>
                        <p className="font-sans text-xs text-zinc-400 dark:text-zinc-400 light:text-zinc-600 leading-relaxed">
                          {strength.desc}
                        </p>
                      </div>
                      </ParticleCard>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Telemetry Monitor Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between pl-2 font-mono text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
              <span>Performance Telemetry</span>
              <span className="text-cyan-400 font-normal">[REALTIME_METRICS]</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {STATISTICS.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  whileHover={{ x: 6 }}
                  className="group relative overflow-visible"
                >
                  <ParticleCard className="glass-card-hover p-6 sm:p-7 rounded-2xl bg-[#0e1117]/80 dark:bg-[#0e1117]/80 light:bg-white/95 border border-white/10 dark:border-white/10 light:border-zinc-300 flex flex-col justify-between shadow-lg relative overflow-hidden h-full">
                    {/* Subtle background telemetry pattern */}
                  <div className="absolute -right-6 -top-6 w-28 h-28 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-all font-mono">
                        {stat.value}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] mt-2 animate-pulse" />
                    </div>
                    
                    <h4 className="font-display font-bold text-xs sm:text-sm text-white dark:text-white light:text-zinc-900 uppercase tracking-wider mt-2 group-hover:text-cyan-300 transition-colors">
                      {stat.label}
                    </h4>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-zinc-400 dark:text-zinc-400 light:text-zinc-600 leading-relaxed mt-4 border-t border-white/5 dark:border-white/5 light:border-zinc-200 pt-3 relative z-10">
                    {stat.description}
                  </p>
                  </ParticleCard>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
