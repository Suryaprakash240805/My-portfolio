import { motion } from 'motion/react';
import { GraduationCap, Calendar, Star, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';
import BorderGlow from './BorderGlow';
import { EDUCATION } from '../data';

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-b from-cyan-500/10 via-purple-500/10 to-transparent rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">

        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-100 border border-cyan-500/20 text-cyan-400 dark:text-cyan-400 light:text-cyan-700 font-mono text-xs font-semibold uppercase tracking-widest mb-4"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>CHRONOLOGICAL FOUNDATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white dark:text-white light:text-zinc-900 tracking-tight"
          >
            Education <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">Timeline</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mt-5 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
        </div>

        {/* Timeline Layout */}
        <div className="relative mt-8">
          {/* Vertical Spine */}
          <div className="absolute left-[18px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent transform md:-translate-x-1/2 z-0 shadow-[0_0_12px_rgba(34,211,238,0.5)]" />

          <div className="space-y-16">
            {EDUCATION.map((edu, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={edu.id}
                  className={`relative flex flex-col md:flex-row items-stretch ${isEven ? 'md:flex-row-reverse' : ''
                    }`}
                >
                  {/* Timeline Pulse Node */}
                  <div className="absolute left-[18px] md:left-1/2 top-6 transform -translate-x-1/2 z-10 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.25 }}
                      className="w-10 h-10 rounded-full bg-[#0e1117] dark:bg-[#0e1117] light:bg-white border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.6)] cursor-pointer"
                    >
                      <GraduationCap className="w-5 h-5 text-cyan-400" />
                    </motion.div>
                  </div>

                  {/* Left spacer for desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40, y: 10 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="w-full md:w-[46%] pl-14 md:pl-0"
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
                    <div className="p-7 sm:p-8 relative overflow-hidden group h-full">

                      {/* Subtle header bar */}
                      <div className="flex items-center justify-between pb-4 border-b border-white/5 dark:border-white/5 light:border-zinc-200 font-mono text-xs mb-4">
                        <div className="flex items-center gap-2 text-cyan-400 font-bold">
                          <Calendar className="w-3.5 h-3.5 text-purple-400" />
                          <span>{edu.duration}</span>
                        </div>
                        <span className="text-zinc-500 font-semibold">[EDU_RECORD]</span>
                      </div>

                      {/* Institution & Degree */}
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white dark:text-white light:text-zinc-900 group-hover:text-cyan-300 transition-colors">
                        {edu.institution}
                      </h3>

                      <p className="font-mono text-xs sm:text-sm text-purple-400 dark:text-purple-400 light:text-purple-700 font-semibold mt-1.5 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{edu.degree}</span>
                      </p>

                      {/* Grade Badge */}
                      <div className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cyan-950/40 dark:bg-cyan-950/40 light:bg-cyan-100 border border-cyan-500/30 shadow-sm">
                        <Star className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400 animate-pulse" />
                        <span className="font-mono text-[11px] font-bold text-cyan-300 dark:text-cyan-300 light:text-cyan-700 uppercase tracking-wider">
                          {edu.grade}
                        </span>
                      </div>

                      {/* Specific achievements list */}
                      <ul className="mt-6 space-y-2.5 border-t border-white/5 dark:border-white/5 light:border-zinc-200 pt-5">
                        {edu.achievements.map((ach, bulletIdx) => (
                          <li
                            key={bulletIdx}
                            className="font-sans text-xs sm:text-sm text-zinc-300 dark:text-zinc-300 light:text-zinc-700 flex items-start gap-2.5 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    </BorderGlow>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
