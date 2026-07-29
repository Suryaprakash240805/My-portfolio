import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import ShinyText from './ShinyText';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-8 backdrop-blur-sm bg-black/10">
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 w-full max-w-7xl">
        
        {/* Left Side: Large Photo */}
        <motion.div
          initial={{ opacity: 0, x: -100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative cursor-pointer group"
          onClick={handleEnter}
        >
          {/* Avatar Frame */}
          <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-2 bg-gradient-to-tr from-cyan-400 via-sky-500 to-purple-500 shadow-[0_0_80px_rgba(34,211,238,0.3)] group-hover:scale-105 group-hover:shadow-[0_0_120px_rgba(168,85,247,0.5)] transition-all duration-700 relative z-10">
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

        {/* Right Side: Name */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-center md:text-left flex flex-col items-center md:items-start"
        >
          <div 
            onClick={handleEnter} 
            className="cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
          >
            <h1 className="font-display font-extrabold text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] tracking-tighter leading-none mb-6">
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

      </div>
    </div>
  );
}
