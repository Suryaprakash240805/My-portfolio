import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-8 right-8 z-40 p-3 h-12 w-12 rounded-full flex items-center justify-center bg-[#0e1117]/90 dark:bg-[#0e1117]/90 light:bg-white/90 backdrop-blur-md border border-cyan-500/40 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.35)] hover:bg-cyan-950/80 transition-all cursor-pointer group"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform text-cyan-400" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
