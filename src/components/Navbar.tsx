import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, FileText, Download, Sparkles, Maximize, Minimize } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface NavbarProps {
  onDownloadCV: () => void;
}

export default function Navbar({ onDownloadCV }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Nav endpoints
  const menuItems = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    // Scroll state tracking
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll progress tracking
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Initial theme check
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light';
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        }
      }
    } catch (err) {
      console.error("Error attempting to toggle fullscreen:", err);
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const target = document.querySelector(href);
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
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-400 ${
        isScrolled
          ? 'py-3.5 bg-[#06070a]/90 dark:bg-[#06070a]/90 light:bg-[#f3f5f8]/90 backdrop-blur-xl border-b border-white/10 dark:border-white/10 light:border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      {/* Scroll indicator bar */}
      <div 
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 transition-all duration-75 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* LOGO */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="font-display font-bold text-xl md:text-2xl text-cyan-400 select-none tracking-wider flex items-center gap-2 group cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
          <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 dark:from-white dark:via-cyan-200 dark:to-cyan-400 light:from-zinc-900 light:to-cyan-600 bg-clip-text text-transparent group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-all">
            {PERSONAL_INFO.handle}
          </span>
        </a>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-1 bg-zinc-900/60 dark:bg-zinc-900/60 light:bg-white/80 p-1.5 rounded-full border border-white/5 dark:border-white/5 light:border-zinc-200/80 backdrop-blur-md shadow-inner">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-4 py-1.5 rounded-full font-sans text-xs font-semibold text-zinc-300 dark:text-zinc-300 light:text-zinc-700 hover:text-cyan-400 dark:hover:text-cyan-300 light:hover:text-cyan-600 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-zinc-100 transition-all active-nav tracking-wide uppercase cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 border-l border-zinc-800 dark:border-zinc-800 light:border-zinc-200 pl-6">
            {/* Fullscreen Toggle */}
            <button
              onClick={toggleFullscreen}
              className="p-2.5 rounded-full bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 hover:border-cyan-500/40 hover:scale-105 transition-all cursor-pointer text-zinc-300 dark:text-zinc-300 light:text-zinc-700 focus:outline-none shadow-sm"
              title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4 text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.5)]" />
              ) : (
                <Maximize className="w-4 h-4 text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.5)]" />
              )}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 hover:border-cyan-500/40 hover:scale-105 transition-all cursor-pointer text-zinc-300 dark:text-zinc-300 light:text-zinc-700 focus:outline-none shadow-sm"
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              <Sun className="w-4 h-4 hidden dark:block text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]" />
              <Moon className="w-4 h-4 block dark:hidden text-indigo-500" />
            </button>

            {/* Resume Button */}
            <button
              onClick={onDownloadCV}
              className="group relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-display text-xs font-bold tracking-wider text-black bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 hover:scale-[1.03] active:scale-[0.98] shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all cursor-pointer overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <Sparkles className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">RESUME</span>
            </button>
          </div>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-full bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 text-cyan-400 focus:outline-none"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 text-zinc-300 dark:text-zinc-300 light:text-zinc-700 focus:outline-none"
          >
            <Sun className="w-4 h-4 hidden dark:block text-amber-400" />
            <Moon className="w-4 h-4 block dark:hidden text-indigo-500" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-zinc-900/80 dark:bg-zinc-900/80 light:bg-white border border-white/10 dark:border-white/10 light:border-zinc-300 text-cyan-400 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drop-down Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#06070a]/95 dark:bg-[#06070a]/95 light:bg-white/95 backdrop-blur-[24px] border-b border-white/10 shadow-2xl"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-display font-semibold text-base text-zinc-300 dark:text-zinc-300 light:text-zinc-800 hover:text-cyan-400 py-2 border-b border-zinc-800/40 dark:border-zinc-800/40 light:border-zinc-200 flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-cyan-400 text-xs font-mono">&rarr;</span>
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  onDownloadCV();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 mt-3 rounded-full font-display text-sm font-bold tracking-wider text-black bg-gradient-to-r from-cyan-400 to-purple-400 cursor-pointer shadow-[0_0_20px_rgba(34,211,238,0.3)]"
              >
                <Download className="w-4 h-4" />
                DOWNLOAD CV
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
