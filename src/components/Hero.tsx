import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, FileDown, ArrowDown, Terminal, Sparkles, Cpu, Shield } from 'lucide-react';
import DotField from './DotField';
import GradualBlur from './GradualBlur';
import ShinyText from './ShinyText';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onDownloadCV: () => void;
}

const TYPING_TILES = [
  "AI/ML Engineer",
  "Full Stack Developer",
  "B.Tech CSE (AIML) Scholar",
  "Software Engineer"
];

export default function Hero({ onDownloadCV }: HeroProps) {
  const [currentTileIdx, setCurrentTileIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = TYPING_TILES[currentTileIdx];
    const typingSpeed = isDeleting ? 30 : 60;

    const handleType = () => {
      if (!isDeleting) {
        setTypedText(fullText.substring(0, typedText.length + 1));
        if (typedText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        setTypedText(fullText.substring(0, typedText.length - 1));
        if (typedText === '') {
          setIsDeleting(false);
          setCurrentTileIdx((prev) => (prev + 1) % TYPING_TILES.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentTileIdx]);

  const handleContactClick = () => {
    const target = document.querySelector('#contact');
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Decorative localized ambient glowing elements */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-purple-500/15 to-transparent blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[30%] w-[280px] h-[280px] rounded-full bg-purple-500/10 dark:bg-purple-500/10 light:bg-purple-500/5 blur-[90px] pointer-events-none z-0" />

      {/* Hero Outer Glass Panel */}
      <div className="relative max-w-5xl mx-auto px-6 z-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="glass-panel backdrop-blur-2xl bg-[#0e0e11]/80 dark:bg-[#0e0e11]/80 light:bg-white/90 p-8 sm:p-12 md:p-16 rounded-[28px] border border-white/10 dark:border-white/10 light:border-zinc-300/60 shadow-[0_30px_100px_rgba(0,0,0,0.7)] relative overflow-hidden flex flex-col items-center"
        >
          {/* DotField Backing */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-[28px]">
            <DotField
              dotRadius={1.5}
              dotSpacing={14}
              bulgeStrength={67}
              glowRadius={160}
              sparkle={false}
              waveAmplitude={0}
              cursorRadius={500}
              cursorForce={0.1}
              bulgeOnly
              gradientFrom="#0d06ee"
              gradientTo="#00caff"
              glowColor="#00020c"
            />
          </div>

          {/* Live System Status Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-950/80 dark:bg-zinc-950/80 light:bg-white border border-cyan-500/30 dark:border-cyan-500/30 light:border-cyan-500/40 shadow-[0_0_20px_rgba(34,211,238,0.15)] mb-8 z-10 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
            </span>
            <span className="font-mono text-[11px] font-semibold text-cyan-300 dark:text-cyan-300 light:text-cyan-700 uppercase tracking-widest flex items-center gap-1.5">
              AI / ML ENGINEERING CORE
            </span>
          </motion.div>

          {/* Glowing Avatar Group with Cybernetic HUD Rings */}
          <div className="relative mb-10 z-10 flex items-center justify-center">
            <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center">
              {/* Rotating Outer Cybernetic Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/30 dark:border-cyan-500/30 light:border-cyan-600/40 p-2 pointer-events-none"
              />

              {/* Counter-Rotating Inner Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 rounded-full border border-purple-500/20 dark:border-purple-500/20 light:border-purple-600/30 pointer-events-none"
              />

              {/* Avatar Frame */}
              <div className="w-36 h-36 md:w-44 md:h-44 p-1 rounded-full bg-gradient-to-tr from-cyan-400 via-sky-500 to-purple-500 select-none shadow-[0_0_50px_rgba(34,211,238,0.3)] relative z-10">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover border-4 border-[#0e0e11] dark:border-[#0e0e11] light:border-white grayscale-[15%] hover:grayscale-0 transition-all duration-500 scale-[1.01]"
                />
              </div>

              {/* Soft pulsing halo */}
              <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-xl scale-125 animate-pulse-slow pointer-events-none" />

              {/* Floating Telemetry Badge Left */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-1 -left-12 px-3 py-1.5 rounded-xl bg-zinc-950/90 dark:bg-zinc-950/90 light:bg-white/95 border border-white/10 dark:border-white/10 light:border-zinc-300 shadow-xl backdrop-blur-md hidden sm:flex items-center gap-2 z-20"
              >
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <div className="text-left font-mono text-[9px]">
                  <div className="text-zinc-400 uppercase">NEURAL ENGINE</div>
                  <div className="text-white dark:text-white light:text-zinc-900 font-bold">OPTIMAL</div>
                </div>
              </motion.div>


            </div>
          </div>

          <div className="relative z-10 space-y-5 max-w-3xl">
            {/* Display Name */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight">
              <ShinyText
                text={PERSONAL_INFO.name}
                speed={2.5}
                delay={0}
                color="var(--shiny-text-base)"
                shineColor="var(--shiny-text-shine)"
                spread={100}
                direction="left"
                yoyo={false}
                pauseOnHover={false}
                disabled={false}
              />
            </h1>

            {/* Terminal Styled Auto-Typing Role Box */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl bg-zinc-950/90 dark:bg-zinc-950/90 light:bg-zinc-900 border border-white/10 dark:border-white/10 light:border-zinc-800 shadow-xl mx-auto">
              <div className="font-mono text-sm sm:text-base md:text-lg text-cyan-400 flex items-center gap-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 font-bold">
                  {typedText}
                </span>
                <span className="w-2 h-5 bg-cyan-400 animate-blink inline-block ml-0.5" />
              </div>
            </div>

            {/* Premium Brief Paragraph */}
            <p className="font-sans text-sm sm:text-base md:text-lg text-zinc-400 dark:text-zinc-400 light:text-zinc-800 leading-relaxed mx-auto max-w-2xl pt-2">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* CTA Button Grid */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 mt-10">
            <button
              onClick={onDownloadCV}
              className="group relative flex items-center gap-2.5 px-8 py-4 rounded-full font-display text-xs font-bold tracking-wider text-black bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-300 hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_35px_rgba(34,211,238,0.5)] transition-all cursor-pointer overflow-hidden uppercase"
            >
              <span className="absolute inset-0 bg-white/25 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <FileDown className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Download CV / Resume</span>
            </button>

            <button
              onClick={handleContactClick}
              className="flex items-center gap-2.5 px-8 py-4 rounded-full font-display text-xs font-bold tracking-wider text-white dark:text-white light:text-zinc-900 bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 hover:bg-zinc-800 light:hover:bg-zinc-100 hover:border-cyan-400/40 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer shadow-sm uppercase"
            >
              <span>Initiate Connection</span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            </button>
          </div>

          {/* Social icons bottom footer of card */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-6 mt-12 text-zinc-400 dark:text-zinc-400 light:text-zinc-600 border-t border-white/10 dark:border-white/10 light:border-zinc-200/60 pt-8 w-full">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500 font-semibold">
              Professional Endpoints:
            </span>
            <div className="flex gap-4">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-zinc-900/60 dark:bg-zinc-900/60 light:bg-white border border-white/5 dark:border-white/5 light:border-zinc-300 hover:text-cyan-400 hover:border-cyan-500/30 hover:-translate-y-1 transition-all shadow-sm"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-zinc-900/60 dark:bg-zinc-900/60 light:bg-white border border-white/5 dark:border-white/5 light:border-zinc-300 hover:text-cyan-400 hover:border-cyan-500/30 hover:-translate-y-1 transition-all shadow-sm"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 rounded-xl bg-zinc-900/60 dark:bg-zinc-900/60 light:bg-white border border-white/5 dark:border-white/5 light:border-zinc-300 hover:text-cyan-400 hover:border-cyan-500/30 hover:-translate-y-1 transition-all shadow-sm"
                title="Email Contact"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Scroll down mouse indicator */}
        <div className="flex flex-col items-center mt-12 text-zinc-500 cursor-pointer pointer-events-auto select-none gap-2 z-10" onClick={handleContactClick}>
          <span className="font-mono text-[10px] tracking-widest uppercase font-semibold">Explore Core CV</span>
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <ArrowDown className="w-4 h-4 text-cyan-400" />
          </motion.div>
        </div>
      </div>

      {/* Gradual scroll down mask blur */}
      <GradualBlur
        target="parent"
        position="bottom"
        height="7rem"
        strength={2}
        divCount={5}
        curve="bezier"
        exponential
        opacity={1}
      />
    </section>
  );
}
