import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import ShinyText from './ShinyText';
import HalftoneReveal from './HalftoneReveal';
// @ts-ignore
import cutoutPortrait from '../assets/images/my-pic-cutout.webp';
import { MousePointerClick } from 'lucide-react';

export default function IntroScreen({ onEnter }: { onEnter: () => void }) {
  const handleEnter = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen request was blocked or failed:", err);
    }
    onEnter();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 sm:p-8 backdrop-blur-sm bg-black/10 overflow-y-auto">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-10 xl:gap-14 w-full max-w-[90rem] my-auto">
        
        {/* Left Side: Large Photo */}
        <motion.div
          initial={{ opacity: 0, x: -100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative cursor-pointer group shrink-0"
          onClick={handleEnter}
        >
          {/* Avatar Frame */}
          <div className="w-52 h-52 sm:w-60 sm:h-60 lg:w-64 lg:h-64 xl:w-72 xl:h-72 rounded-full p-2 bg-gradient-to-tr from-cyan-400 via-sky-500 to-purple-500 shadow-[0_0_80px_rgba(34,211,238,0.3)] group-hover:scale-105 group-hover:shadow-[0_0_120px_rgba(168,85,247,0.5)] transition-all duration-700 relative z-10">
            <img
              src={PERSONAL_INFO.avatarUrl}
              alt="Enter Portfolio"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover border-[6px] border-[#0e0e11] dark:border-[#0e0e11] light:border-white grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
          
          {/* Subtle rotating cyber ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-4 rounded-full border border-dashed border-cyan-400/40 pointer-events-none"
          />

          {/* Click prompt icon */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-zinc-900/80 px-5 py-2.5 rounded-full border border-cyan-500/30 backdrop-blur-md whitespace-nowrap z-20 shadow-lg"
          >
            <MousePointerClick className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-cyan-300 uppercase tracking-wider">Click to Enter</span>
          </motion.div>
        </motion.div>

        {/* Center: Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-center lg:text-left flex flex-col items-center lg:items-start mt-6 lg:mt-0"
        >
          <div 
            onClick={handleEnter} 
            className="cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
          >
            <h1 className="font-display font-extrabold text-6xl sm:text-7xl lg:text-[5.25rem] xl:text-[7rem] 2xl:text-[8.5rem] tracking-tighter leading-none mb-6">
              <ShinyText
                text={PERSONAL_INFO.name.split(' ')[0]}
                speed={2.5}
                color="var(--shiny-text-base)"
                shineColor="var(--shiny-text-shine)"
                spread={100}
                direction="left"
              />
              <br />
              <ShinyText
                text={PERSONAL_INFO.name.split(' ')[1] || ''}
                speed={2.5}
                color="var(--shiny-text-base)"
                shineColor="var(--shiny-text-shine)"
                spread={100}
                direction="left"
              />
            </h1>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]" 
          />
        </motion.div>

        {/* Right Side: Interactive HalftoneReveal Portrait (borderless, blended into background) */}
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.92 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          className="w-72 h-72 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] xl:w-[420px] xl:h-[420px] 2xl:w-[480px] 2xl:h-[480px] shrink-0 relative"
          role="img"
          aria-label={`Interactive halftone portrait of ${PERSONAL_INFO.name}`}
        >
          <HalftoneReveal
            src={cutoutPortrait}
            mode="mono"
            shape="dot"
            cellSize={6}
            angle={45}
            inkColor="#f4f1ea"
            paperColor="#120f17"
            revealRadius={160}
            dotScale={1}
            contrast={1.25}
            brightness={-0.08}
            invert={false}
            roughness={0}
            misregistration={0}
            fit="contain"
            accentColor="#ff4f2a"
            softness={0.6}
            linger={1.2}
            reverse={false}
            wander={false}
            clickBurst
            intro
            transparent
          />
        </motion.div>

      </div>
    </div>
  );
}
