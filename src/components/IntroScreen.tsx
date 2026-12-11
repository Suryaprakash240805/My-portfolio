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
    <div className="fixed inset-0 z-50 flex flex-col justify-end md:justify-center px-4 sm:px-8 md:pl-0 md:pr-10 lg:pr-16 pt-6 md:pt-0 pb-0 backdrop-blur-sm bg-black/10 overflow-y-auto overflow-x-hidden">
      <div className="flex flex-col-reverse md:flex-row items-center md:items-end justify-center md:justify-between gap-6 md:gap-8 lg:gap-12 w-full max-w-[1600px] mx-auto md:h-full">

        {/* Left Side: Large Bottom-Anchored Interactive HalftoneReveal Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -80, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[480px] h-[48vh] sm:h-[54vh] md:w-[52vw] md:max-w-[960px] md:h-[94vh] lg:w-[55vw] lg:h-[96vh] shrink-0 relative md:self-end"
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
            align="bottom"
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

        {/* Right Side: Name & Enter Button */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-center md:text-left flex flex-col items-center md:items-start md:self-center md:pb-8 flex-1"
        >
          <div
            onClick={handleEnter}
            className="cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
          >
            <h1 className="font-display font-extrabold text-6xl sm:text-7xl md:text-6xl lg:text-7xl xl:text-[8.25rem] 2xl:text-[9.5rem] tracking-tighter leading-none mb-6">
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
            transition={{ duration: 1, delay: 0.7 }}
            className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]"
          />

          <motion.button
            type="button"
            onClick={handleEnter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 inline-flex items-center gap-2.5 bg-zinc-900/80 hover:bg-zinc-900 px-6 py-3 rounded-full border border-cyan-500/40 hover:border-cyan-400 backdrop-blur-md shadow-[0_0_25px_rgba(34,211,238,0.2)] hover:shadow-[0_0_35px_rgba(34,211,238,0.4)] transition-all cursor-pointer group"
          >
            <MousePointerClick className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
            <span className="font-mono text-xs font-bold text-cyan-300 uppercase tracking-widest">
              Click to Enter
            </span>
          </motion.button>
        </motion.div>

      </div>
    </div>
  );
}
