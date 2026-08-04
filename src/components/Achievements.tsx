import { motion } from 'motion/react';
import { Trophy, Compass, Landmark, Flame, Terminal, Sparkles, Award } from 'lucide-react';
import BorderGlow from './BorderGlow';
import { ACHIEVEMENTS } from '../data';

// Custom icons picker based on entry indexing
const ICONS = [Trophy, Flame, Landmark, Compass];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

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
            <span>ACCOLADES &amp; MILESTONES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white dark:text-white light:text-zinc-900 tracking-tight"
          >
            Key Honors &amp; <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">Achievements</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mt-5 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
        </div>

        {/* Accolades grid structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {ACHIEVEMENTS.map((ach, idx) => {
            const IconComp = ICONS[idx % ICONS.length];

            return (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="h-full"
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
                <div className="p-7 sm:p-8 flex items-start gap-5 group relative overflow-hidden h-full">
                {/* Subtle trophy glow in corner */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-gradient-to-bl from-purple-500/15 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                {/* Accent Icon Holder */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 text-purple-400 group-hover:scale-110 group-hover:border-purple-400 transition-all duration-300 shadow-inner">
                    <IconComp className="w-6 h-6 text-purple-400" />
                  </div>
                </div>

                {/* Text blocks mapping details */}
                <div className="space-y-3.5 flex-grow relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 pb-2 border-b border-white/5 dark:border-white/5 light:border-zinc-200">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white dark:text-white light:text-zinc-900 leading-snug group-hover:text-cyan-300 transition-colors">
                      {ach.title}
                    </h3>
                    <span className="font-mono text-[11px] text-cyan-400 font-bold uppercase tracking-widest sm:text-right mt-0.5 bg-cyan-950/40 px-2.5 py-1 rounded-md border border-cyan-500/20">
                      {ach.year}
                    </span>
                  </div>

                  {/* Issuing organizer badge descriptor */}
                  <div className="flex items-center gap-1.5 font-mono text-xs text-purple-300 dark:text-purple-300 light:text-purple-700 font-bold">
                    <Award className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{ach.organizer}</span>
                  </div>

                  <p className="font-sans text-xs sm:text-sm text-zinc-300 dark:text-zinc-300 light:text-zinc-700 leading-relaxed pt-1">
                    {ach.description}
                  </p>

                  {/* Highlight metric if present */}
                  {ach.metric && (
                    <div className="pt-2">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gradient-to-r from-purple-950/40 to-cyan-950/40 dark:from-purple-950/40 dark:to-cyan-950/40 light:from-purple-100 light:to-cyan-100 border border-purple-500/30 rounded-xl shadow-sm">
                        <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                        <span className="font-mono text-[11px] font-bold text-purple-200 dark:text-purple-200 light:text-purple-900 uppercase tracking-widest">
                          {ach.metric}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                </div>
                </BorderGlow>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
