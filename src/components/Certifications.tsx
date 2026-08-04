import { motion } from 'motion/react';
import { Award, ShieldCheck, ArrowUpRight, Terminal, CheckCircle2, Sparkles } from 'lucide-react';
import BorderGlow from './BorderGlow';
import { CERTIFICATIONS } from '../data';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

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
            <span>ACCREDITATION &amp; VALIDATION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white dark:text-white light:text-zinc-900 tracking-tight"
          >
            Professional <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">Certifications</span>
          </motion.h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mt-5 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
        </div>

        {/* Certifications Card Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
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
              <div className="p-6 sm:p-7 flex flex-col justify-between min-h-[250px] select-none group relative overflow-hidden h-full">
              {/* Subtle cybernetic corner glow */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-bl from-cyan-500/15 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

              <div>
                {/* Header block with glowing cert icon */}
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400 transition-all duration-300 shadow-inner">
                    <ShieldCheck className="w-6 h-6 text-cyan-400" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-widest">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>VERIFIED</span>
                  </span>
                </div>

                {/* Certificate content description */}
                <div className="space-y-2 mt-5 flex-grow">
                  <h3 className="font-display font-bold text-base sm:text-lg text-white dark:text-white light:text-zinc-900 leading-snug group-hover:text-cyan-300 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-purple-400 dark:text-purple-400 light:text-purple-700 font-medium flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>{cert.issuer}</span>
                  </p>
                </div>
              </div>

              {/* Card Footer credentials lock with verify actions */}
              <div className="border-t border-white/10 dark:border-white/10 light:border-zinc-200 pt-4 mt-6 flex items-center justify-between relative z-10">
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 block uppercase tracking-wider font-semibold">
                    ID: {cert.credentialId}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-400 light:text-zinc-600 block mt-0.5">
                    {cert.date}
                  </span>
                </div>

                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl inline-flex items-center gap-1.5 bg-zinc-900 dark:bg-zinc-900 light:bg-zinc-100 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-sky-400 hover:text-black border border-white/10 dark:border-white/10 light:border-zinc-300 text-xs text-cyan-400 font-mono font-bold uppercase tracking-wider transition-all shadow-sm group/btn cursor-pointer"
                  title="Verify accreditation credentials"
                >
                  <span>Verify</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>
              </div>
              </BorderGlow>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
