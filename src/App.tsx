import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CursorEffect from './components/CursorEffect';
import BackgroundEffect from './components/BackgroundEffect';
import SoftAurora from './components/SoftAurora';
import IntroScreen from './components/IntroScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GlyphPortal from './components/GlyphPortal';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import BackToTop from './components/BackToTop';
import ResumeModal from './components/ResumeModal';
import { PERSONAL_INFO } from './data';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };

  return (
    <div className="min-h-screen relative font-sans text-zinc-300 dark:text-zinc-300 light:text-zinc-800 transition-colors duration-450 selection:bg-cyan-500/30 selection:text-cyan-200 bg-[#060608] dark:bg-[#060608] light:bg-slate-50">
      {/* SoftAurora Background Layer */}
      <div className="fixed inset-0 z-0">
        <SoftAurora
          speed={0.6}
          scale={1.5}
          brightness={1}
          color1="#f7f7f7"
          color2="#e100ff"
          noiseFrequency={2.5}
          noiseAmplitude={1}
          bandHeight={0.5}
          bandSpread={1}
          octaveDecay={0.1}
          layerOffset={0}
          colorSpeed={1}
          enableMouseInteraction={true}
          mouseInfluence={0.25}
        />
      </div>

      {/* Background Orbs & Floating Particles */}
      <BackgroundEffect />

      {/* Cyber Cursor follow Trails */}
      <CursorEffect />

      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <IntroScreen key="intro" onEnter={() => setHasEntered(true)} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            className="relative z-10 w-full"
          >
            {/* Sticky Global Navigation */}
            <Navbar onDownloadCV={handleOpenResume} />

      {/* Main Sections Body */}
      <main className="relative z-10 w-full overflow-x-clip">
        {/* Hero Section Container */}
        <Hero onDownloadCV={handleOpenResume} />

        {/* Section Divider Spacer Grid */}
        <div className="max-w-7xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-cyan-900/40 dark:via-cyan-900/40 light:via-cyan-200 to-transparent" />

        {/* About Profile Block */}
        <GlyphPortal word="ABOUT" focusChar="O" enterLabel="Enter About" scrollLength={1.8} annotations>
          <About />
        </GlyphPortal>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-cyan-900/40 dark:via-cyan-900/40 light:via-cyan-200 to-transparent" />

        {/* Technical Skills Tabs Track */}
        <GlyphPortal word="SKILLS" focusChar="I" enterLabel="Enter Skills" scrollLength={1.8} annotations>
          <Skills />
        </GlyphPortal>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-cyan-900/40 dark:via-cyan-900/40 light:via-cyan-200 to-transparent" />

        {/* In-Production Projects Showcase filter card matrix */}
        <GlyphPortal word="PROJECTS" focusChar="J" enterLabel="Enter Projects" scrollLength={1.8} annotations>
          <Projects />
        </GlyphPortal>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-purple-900/40 dark:via-purple-900/40 light:via-purple-200 to-transparent" />

        {/* Academic Foundation Timeline */}
        <GlyphPortal word="EDUCATION" focusChar="A" enterLabel="Enter Education" scrollLength={1.8} annotations>
          <Education />
        </GlyphPortal>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-purple-900/40 dark:via-purple-900/40 light:via-purple-200 to-transparent" />

        {/* accredited Professional Solutions Credentials */}
        <GlyphPortal word="CERTIFICATIONS" focusChar="A" enterLabel="Enter Certifications" scrollLength={1.8} annotations>
          <Certifications />
        </GlyphPortal>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-purple-900/40 dark:via-purple-900/40 light:via-purple-200 to-transparent" />

        {/* Key Honors awards hackathons */}
        <GlyphPortal word="ACHIEVEMENTS" focusChar="M" enterLabel="Enter Achievements" scrollLength={1.8} annotations>
          <Achievements />
        </GlyphPortal>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto px-6 h-[1px] bg-gradient-to-r from-transparent via-cyan-900/60 dark:via-cyan-900/60 light:via-cyan-300 to-transparent" />

        {/* Recruiter connection portal with validators */}
        <GlyphPortal word="CONTACT" focusChar="T" enterLabel="Enter Contact" scrollLength={1.8} annotations>
          <Contact />
        </GlyphPortal>
      </main>

      {/* Interactive Global Footer node */}
      <footer className="relative z-10 w-full py-16 bg-[#0e1117]/80 dark:bg-[#0e1117]/80 light:bg-slate-100 border-t border-white/10 dark:border-white/10 light:border-zinc-300 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display font-extrabold text-xl text-white dark:text-white light:text-zinc-900 tracking-wider flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              {PERSONAL_INFO.handle}
            </span>
            <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest leading-none font-bold">
              AI/ML Scholar &amp; Systems Developer
            </span>
          </div>

          <p className="font-mono text-xs text-zinc-500 text-center md:text-right font-medium">
            &copy; {new Date().getFullYear()} Surya Prakash &bull; System Node Active &bull; <span className="text-purple-400">Bangalore, India</span>
          </p>
        </div>
      </footer>

      {/* Print PDF CV / Resume dynamic layer */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
        )}
      </AnimatePresence>

      {/* Back to top scroll widget */}
      <BackToTop />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
