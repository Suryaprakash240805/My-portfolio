'use client';

import {
  createContext,
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore
} from 'react';
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, SVGProps } from 'react';
import {
  animate,
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'motion/react';
import type { MotionStyle, Transition } from 'motion/react';
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { CERTIFICATIONS, PERSONAL_INFO } from '../data';
// @ts-ignore
import cutoutPortrait from '../assets/images/my-pic-cutout.webp';

const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(' ');

interface HeroProps {
  onDownloadCV: () => void;
}

export interface EditorialProjectBook {
  label: string;
  title: string;
  coverLines: string[];
  topics: string[];
  art: 'shield' | 'urban' | 'satellite' | 'mentor';
  colors: { cover: string; type: string; spine: string };
  chapter: string;
  chapterTitle: string;
  text: string;
}

export interface EditorialLetter {
  eyebrow: string;
  greeting: string;
  stamp: string;
  postmark: string;
  seal: string;
  sealing: string;
  messages: string[];
  counter: string;
}

export interface EditorialSocialLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;
const SWEEP_EASE = [0.76, 0, 0.24, 1] as const;

const MOTION_CONFIG = {
  delays: { first: 0.08, last: 0.22, portrait: 0.36, book: 0.55, pad: 0.65, intro: 0.75, socials: 1.05 },
  letterStagger: 0.055,
  depth: { portrait: 14, first: 6, last: 9 },
  letter: { perCharacter: 0.055, pauseAfterPunctuation: 0.32, beforeSeal: 1.4, press: 0.8, sealHold: 4.4 },
  bookTilt: 14,
  bookOpen: 34,
  bookCycle: 3.6,
  spotlight: { radius: 145, readyAfter: 1.9 },
  cursor: { dot: 10, ring: 44, disc: 72, readLabel: 'Click' }
} as const;

const SPLASH_CONFIG = {
  drawAt: 0.08,
  drawDuration: 0.72,
  floodAt: 0.66,
  floodDuration: 0.62,
  openAt: 1.32,
  openDuration: 0.82,
  fontTimeout: 1.0
} as const;

const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  composition: '(min-width: 1024px) and (min-aspect-ratio: 5/4)',
  reducedMotion: '(prefers-reduced-motion: reduce)'
};

const NAME = {
  first: PERSONAL_INFO.name.split(' ')[0] || 'Surya',
  last: PERSONAL_INFO.name.split(' ')[1] || 'Prakash'
};

const INTRO_DATA = {
  roles: ['AI / ML Engineer', 'Full Stack', 'Software Engineer'],
  headline: ['Engineering', 'intelligent systems', 'at scale.'],
  description:
    'B.Tech CSE (AIML) scholar at Alliance University building Deep Learning, LLM, and geospatial intelligence platforms.'
};

const FEATURED_BOOKS: EditorialProjectBook[] = [
  {
    label: 'Latest Project',
    title: 'PhishShield',
    coverLines: ['Phish', 'Shield', 'AI'],
    topics: ['Python', 'SHAP', 'ML'],
    art: 'shield',
    colors: { cover: '#0b1322', type: '#e0f2fe', spine: '#22d3ee' },
    chapter: 'Build 01',
    chapterTitle: 'Offline URL Risk',
    text: 'Strictly offline phishing detector with 15 lexical features, 0.9242 ROC-AUC, and SHAP attribution.'
  },
  {
    label: 'Featured System',
    title: 'Urban Planner',
    coverLines: ['Predictive', 'Urban', 'Planner'],
    topics: ['React', 'FastAPI', 'GIS'],
    art: 'urban',
    colors: { cover: '#131026', type: '#f3e8ff', spine: '#a855f7' },
    chapter: 'Build 02',
    chapterTitle: 'HITL Geospatial',
    text: 'Full-stack AI infrastructure planner for Tier-2 and Tier-3 cities with expert validation.'
  },
  {
    label: 'Deep Learning',
    title: 'Settlement AI',
    coverLines: ['Low-Data', 'Satellite', 'Transfer'],
    topics: ['PyTorch', 'Vision'],
    art: 'satellite',
    colors: { cover: '#0a1920', type: '#cffafe', spine: '#38bdf8' },
    chapter: 'Build 03',
    chapterTitle: 'Sparse Data',
    text: 'Transfer learning pipeline detecting informal settlements from satellite imagery in low-data regions.'
  },
  {
    label: 'Hackathon Lead',
    title: 'Career Mentor',
    coverLines: ['AI Career', 'Mentor', 'Platform'],
    topics: ['Groq', 'React', 'MySQL'],
    art: 'mentor',
    colors: { cover: '#161124', type: '#f5f3ff', spine: '#c084fc' },
    chapter: 'Build 04',
    chapterTitle: 'Resume Intel',
    text: 'Evaluates GitHub activity and resumes with Groq LLM insights for personalized career guidance.'
  }
];

const BOOK_CARD = {
  href: '#projects',
  open: 'Open',
  close: 'Close and show the next project',
  folio: '01'
};

const LETTER_DATA = {
  eyebrow: 'Certifications',
  stamp: 'Certified\n& Verified',
  seal: 'SP',
  sealing: 'Verified Credential',
  counter: 'Cert'
};

/* ----------------------------- Contexts ----------------------------- */

const IntroContext = createContext(true);
const useIntroStarted = () => useContext(IntroContext);

const OnScreenContext = createContext(true);
const useHeroOnScreen = () => useContext(OnScreenContext);

const useMediaQuery = (query: string) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
};

const reveal = (reduceMotion: boolean | null, delay: number, duration = 1): Transition =>
  reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };

/* ----------------------------- SVG Filters & Cover Art ----------------------------- */

const AuthorInkFilters = (props: SVGProps<SVGSVGElement>) => (
  <svg width="0" height="0" aria-hidden focusable="false" className="absolute" {...props}>
    {/* Cyan & Purple Cyber-Editorial Duotone inside the Spotlight */}
    <filter id="ea-ink-duotone" colorInterpolationFilters="sRGB">
      <feColorMatrix
        type="matrix"
        values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
      />
      <feComponentTransfer>
        <feFuncR type="table" tableValues="0.027 0.420 0.133 0.941" />
        <feFuncG type="table" tableValues="0.035 0.145 0.827 0.992" />
        <feFuncB type="table" tableValues="0.055 0.720 0.933 0.996" />
      </feComponentTransfer>
    </filter>

    <filter id="ea-ink-outline">
      <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
      <feComposite in="SourceGraphic" in2="inside" operator="out" />
    </filter>
  </svg>
);

const CoverShield = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
    <rect width="100" height="139" fill="#0b1322" />
    <circle cx="58" cy="96" r="36" fill="#10253f" />
    <path d="M58 66 L78 75 V96 C78 110 58 122 58 122 C58 122 38 110 38 96 V75 Z" fill="#164e63" />
    <path d="M58 73 L72 80 V95 C72 105 58 114 58 114 C58 114 44 105 44 95 V80 Z" fill="#22d3ee" opacity="0.85" />
    <circle cx="58" cy="93" r="6" fill="#0b1322" />
  </svg>
);

const CoverUrban = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
    <rect width="100" height="139" fill="#131026" />
    <circle cx="72" cy="84" r="28" fill="#2e1065" />
    <rect x="14" y="102" width="16" height="37" fill="#4c1d95" />
    <rect x="34" y="88" width="18" height="51" fill="#7e22ce" />
    <rect x="56" y="96" width="16" height="43" fill="#a855f7" />
    <rect x="76" y="108" width="14" height="31" fill="#22d3ee" opacity="0.7" />
  </svg>
);

const CoverSatellite = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
    <rect width="100" height="139" fill="#0a1920" />
    <circle cx="62" cy="98" r="34" fill="#0f2d38" />
    <circle cx="62" cy="98" r="21" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" />
    <circle cx="62" cy="98" r="9" fill="#22d3ee" opacity="0.8" />
    <path d="M18 124 Q48 92 86 112" fill="none" stroke="#7dd3fc" strokeWidth="2.5" opacity="0.7" />
  </svg>
);

const CoverMentor = (props: SVGProps<SVGSVGElement>) => {
  const nodes = Array.from({ length: 12 }, (_, idx) => ({
    x: 24 + (idx % 4) * 18,
    y: 86 + Math.floor(idx / 4) * 14,
    active: idx === 5 || idx === 9
  }));
  return (
    <svg viewBox="0 0 100 139" preserveAspectRatio="xMidYMid slice" aria-hidden {...props}>
      <rect width="100" height="139" fill="#161124" />
      {nodes.map((node) => (
        <circle
          key={`${node.x}-${node.y}`}
          cx={node.x}
          cy={node.y}
          r={node.active ? 5 : 3.2}
          fill={node.active ? '#22d3ee' : '#7c3aed'}
          opacity={node.active ? 0.95 : 0.65}
        />
      ))}
    </svg>
  );
};

const COVER_ART = {
  shield: CoverShield,
  urban: CoverUrban,
  satellite: CoverSatellite,
  mentor: CoverMentor
};

/* ----------------------------- Masked Name ----------------------------- */

type MaskedWordProps = {
  text: string;
  delay: number;
  from: 'below' | 'above';
  reverse?: boolean;
};

const measureKerning = (element: HTMLElement, text: string) => {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return [];

  const style = getComputedStyle(element);
  const shown = style.textTransform === 'uppercase' ? text.toUpperCase() : text;
  context.font = `${style.fontWeight} 100px ${style.fontFamily}`;

  const width = (value: string) => context.measureText(value).width;

  return [...shown].map((letter, index) => {
    const next = shown[index + 1];
    return next ? (width(letter + next) - width(letter) - width(next)) / 100 : 0;
  });
};

const MaskedWord = ({ text, delay, from, reverse = false }: MaskedWordProps) => {
  const [kerning, setKerning] = useState<number[]>([]);
  const wordRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReduce();
  const started = useIntroStarted();

  const letters = [...text];
  const offset = from === 'below' ? '105%' : '-105%';

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active && wordRef.current) setKerning(measureKerning(wordRef.current, text));
    });
    return () => {
      active = false;
    };
  }, [text]);

  return (
    <span ref={wordRef} aria-hidden className="inline-block whitespace-nowrap">
      {letters.map((letter, index) => {
        const order = reverse ? letters.length - 1 - index : index;
        return (
          <span
            key={`${letter}-${index}`}
            className="ea-letter-mask inline-block"
            style={kerning[index] ? { marginRight: `${kerning[index]}em` } : undefined}
          >
            <m.span
              className="inline-block"
              initial={{ transform: `translateY(${offset})` }}
              animate={started ? { transform: 'translateY(0%)' } : undefined}
              transition={reveal(reduceMotion, delay + order * MOTION_CONFIG.letterStagger, 1.05)}
            >
              {letter}
            </m.span>
          </span>
        );
      })}
    </span>
  );
};

const useReduce = () => {
  const system = useReducedMotion();
  return system;
};

/* ----------------------------- Spotlight Ink Cursor ----------------------------- */

type CursorMode = 'dot' | 'link' | 'read';
const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 };

const modeFor = (target: EventTarget | null): CursorMode => {
  if (!(target instanceof Element)) return 'dot';
  if (target.closest('.ea-book-frame')) return 'read';
  if (target.closest('a, button')) return 'link';
  return 'dot';
};

const InkCursor = () => {
  const [mode, setMode] = useState<CursorMode>('dot');
  const rootRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<CursorMode>('dot');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const visible = useMotionValue(0);
  const trailX = useSpring(x, TRAIL_SPRING);
  const trailY = useSpring(y, TRAIL_SPRING);

  const { dot, ring, disc, readLabel } = MOTION_CONFIG.cursor;

  useEffect(() => {
    const hero = rootRef.current?.parentElement;
    if (!hero) return;

    const handleMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const next = modeFor(event.target);

      x.set(event.clientX - rect.left);
      y.set(event.clientY - rect.top);
      visible.set(1);

      if (next !== modeRef.current) {
        modeRef.current = next;
        setMode(next);
      }
    };

    const handleLeave = () => visible.set(0);

    hero.addEventListener('pointermove', handleMove, { passive: true });
    hero.addEventListener('pointerleave', handleLeave);

    return () => {
      hero.removeEventListener('pointermove', handleMove);
      hero.removeEventListener('pointerleave', handleLeave);
    };
  }, [x, y, visible]);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 z-[60] overflow-hidden">
      <m.div className="absolute top-0 left-0" style={{ x: trailX, y: trailY, opacity: visible }}>
        <m.div
          className="border-ea-accent absolute rounded-full border-[1.5px]"
          style={{ width: ring, height: ring, left: -ring / 2, top: -ring / 2 }}
          initial={{ transform: 'scale(0.2)', opacity: 0 }}
          animate={mode === 'link' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0.2)', opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
        <m.div
          className="bg-ea-accent text-ea-surface absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase"
          style={{ width: disc, height: disc, left: -disc / 2, top: -disc / 2 }}
          initial={{ transform: 'scale(0)', opacity: 0 }}
          animate={mode === 'read' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0)', opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {readLabel}
        </m.div>
      </m.div>

      <m.div className="absolute top-0 left-0" style={{ x, y, opacity: visible }}>
        <m.div
          className="bg-ea-accent ring-ea-surface absolute rounded-full ring-2"
          style={{ width: dot, height: dot, left: -dot / 2, top: -dot / 2 }}
          animate={{ transform: mode === 'dot' ? 'scale(1)' : mode === 'link' ? 'scale(0.5)' : 'scale(0)' }}
          transition={{ duration: 0.3, ease: EASE }}
        />
      </m.div>
    </div>
  );
};

/* ----------------------------- Ink Splash Opening ----------------------------- */

const FLOOD = { fromRadius: 70, toRadius: 760 };

const InkSplash = ({ onOpen }: { onOpen: () => void }) => {
  const [tracing, setTracing] = useState(false);
  const [done, setDone] = useState(false);
  const openedRef = useRef(false);

  const clipId = useId();
  const wipeId = useId();
  const hole = useMotionValue(0);
  const holeEdge = useTransform(hole, (value) => value - 1);
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`;

  const open = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    onOpen();

    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24;
    animate(hole, radius, { duration: SPLASH_CONFIG.openDuration, ease: SWEEP_EASE }).then(() => setDone(true));
  }, [hole, onOpen]);

  useEffect(() => {
    let active = true;
    const timeout = new Promise((resolve) => window.setTimeout(resolve, SPLASH_CONFIG.fontTimeout * 1000));
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!tracing) return;
    const timer = window.setTimeout(open, SPLASH_CONFIG.openAt * 1000);
    return () => window.clearTimeout(timer);
  }, [tracing, open]);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    window.addEventListener('keydown', open);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener('keydown', open);
    };
  }, [done, open]);

  if (done) return null;

  return (
    <m.div
      aria-hidden
      className="ea-splash bg-ea-surface fixed top-0 left-0 z-50 flex h-svh w-full flex-col"
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={open}
    >
      <div className="ea-wrap flex h-19 shrink-0 items-center">
        <m.p
          className="text-ea-ink/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase"
          initial={{ opacity: 0 }}
          animate={tracing ? { opacity: 1 } : undefined}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          {INTRO_DATA.roles.map((role, index) => (
            <Fragment key={role}>
              {index > 0 && <span className="text-ea-accent">/</span>}
              <span>{role}</span>
            </Fragment>
          ))}
        </m.p>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 23 1000 414" className="ea-splash-name font-ea-display font-black">
          <defs>
            <clipPath id={wipeId}>
              <m.rect
                x={0}
                y={0}
                width={1000}
                height={440}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{ delay: SPLASH_CONFIG.drawAt, duration: SPLASH_CONFIG.drawDuration, ease: EASE }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <m.circle
                cx={0}
                cy={230}
                r={FLOOD.fromRadius}
                initial={{ x: -260, scale: 1 }}
                animate={tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : undefined}
                transition={{ delay: SPLASH_CONFIG.floodAt, duration: SPLASH_CONFIG.floodDuration, ease: SWEEP_EASE }}
              />
            </clipPath>
          </defs>

          <g clipPath={`url(#${wipeId})`} filter="url(#ea-ink-outline)" textAnchor="middle">
            <text x={500} y={248} fontSize={280} letterSpacing="0.02em" fill="var(--color-ea-accent)">
              {NAME.first.toUpperCase()}
            </text>
            <text x={500} y={416} fontSize={164} letterSpacing="0.02em" fill="var(--color-ea-ink)">
              {NAME.last.toUpperCase()}
            </text>
          </g>

          <g clipPath={`url(#${clipId})`} textAnchor="middle">
            <text x={500} y={248} fontSize={280} letterSpacing="0.02em" fill="var(--color-ea-accent)">
              {NAME.first.toUpperCase()}
            </text>
            <text x={500} y={416} fontSize={164} letterSpacing="0.02em" fill="var(--color-ea-ink)">
              {NAME.last.toUpperCase()}
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  );
};

/* ----------------------------- Left Intro & Socials ----------------------------- */

const WRITTEN = {
  hidden: { opacity: 0, transform: 'translateY(0.45em)', clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { opacity: 1, transform: 'translateY(0em)', clipPath: 'inset(-20% -5% -35% -5%)' }
};

const AuthorIntro = () => {
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const start = MOTION_CONFIG.delays.intro;

  return (
    <div className="ea-intro">
      <m.p
        className="ea-intro-roles text-ea-ink font-medium uppercase"
        initial={WRITTEN.hidden}
        animate={started ? WRITTEN.shown : undefined}
        transition={reveal(reduceMotion, start, 0.9)}
      >
        {INTRO_DATA.roles.map((role, index) => (
          <Fragment key={role}>
            {index > 0 && (
              <span aria-hidden className="text-ea-accent">
                /
              </span>
            )}
            <span>{role}</span>
          </Fragment>
        ))}
      </m.p>

      <p className="ea-intro-headline text-ea-ink font-medium">
        {INTRO_DATA.headline.map((line, index) => (
          <m.span
            key={line}
            className="block"
            initial={WRITTEN.hidden}
            animate={started ? WRITTEN.shown : undefined}
            transition={reveal(reduceMotion, start + 0.1 + index * 0.09, 1)}
          >
            {line}
          </m.span>
        ))}
      </p>

      <m.hr
        className="ea-intro-rule bg-ea-accent origin-left border-0"
        initial={{ transform: 'scaleX(0)' }}
        animate={started ? { transform: 'scaleX(1)' } : undefined}
        transition={reveal(reduceMotion, start + 0.45, 0.9)}
      />

      <m.p
        className="ea-intro-description text-ea-muted font-light"
        initial={{ opacity: 0, transform: 'translateY(10px)' }}
        animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
        transition={reveal(reduceMotion, start + 0.55, 0.9)}
      >
        {INTRO_DATA.description}
      </m.p>
    </div>
  );
};

const SocialLinks = ({ onDownloadCV }: { onDownloadCV: () => void }) => {
  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const enter = (step: number) => reveal(reduceMotion, MOTION_CONFIG.delays.socials + step * 0.07, 0.8);

  const links: EditorialSocialLink[] = [
    { label: 'GitHub', href: PERSONAL_INFO.github },
    { label: 'LinkedIn', href: PERSONAL_INFO.linkedin },
    { label: 'Email', href: `mailto:${PERSONAL_INFO.email}` },
    { label: 'CV', onClick: onDownloadCV }
  ];

  return (
    <ul
      aria-label="Social links"
      className="ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]"
    >
      {links.map((link, index) => (
        <Fragment key={link.label}>
          {index > 0 && (
            <m.li
              aria-hidden
              className="text-ea-accent"
              initial={{ opacity: 0 }}
              animate={started ? { opacity: 1 } : undefined}
              transition={enter(index * 2 - 1)}
            >
              /
            </m.li>
          )}
          <m.li
            initial={{ opacity: 0, transform: 'translateY(8px)' }}
            animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={enter(index * 2)}
          >
            {link.href ? (
              <a
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                className="ea-link inline-flex min-h-10 items-center"
              >
                {link.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={link.onClick}
                className="ea-link inline-flex min-h-10 items-center cursor-pointer bg-transparent border-0 p-0 text-inherit font-inherit"
              >
                {link.label}
              </button>
            )}
          </m.li>
        </Fragment>
      ))}
    </ul>
  );
};

/* ----------------------------- Self-Writing Letter ----------------------------- */

type Stage = 'typing' | 'pressing' | 'sealing';

const tomorrowLabel = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const pad = (value: number) => String(value).padStart(2, '0');

const Envelope = ({ issuer, date }: { issuer: string; date: string }) => {
  const reduceMotion = useReduce();
  const timing = (delay: number, duration: number) =>
    reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };

  return (
    <span aria-hidden className="ea-envelope">
      <m.span
        className="ea-envelope-letter"
        initial={{ transform: 'translateY(-78%)' }}
        animate={{ transform: 'translateY(6%)' }}
        transition={timing(0.2, 1.05)}
      />
      <span className="ea-envelope-side ea-envelope-left" />
      <span className="ea-envelope-side ea-envelope-right" />
      <span className="ea-envelope-bottom" />
      <m.span
        className="ea-envelope-flap"
        initial={{ transform: 'rotateX(180deg)', opacity: 0 }}
        animate={{ transform: 'rotateX(0deg)', opacity: 1 }}
        transition={timing(1.2, 0.95)}
      >
        <span className="ea-envelope-flap-shape" />
      </m.span>
      <m.span
        className="ea-wax-seal font-ea-display"
        initial={{ transform: 'scale(2.2)', opacity: 0 }}
        animate={{ transform: 'scale(1)', opacity: 1 }}
        transition={timing(2.25, 0.55)}
      >
        {LETTER_DATA.seal}
      </m.span>
      <m.span
        className="ea-postmark"
        initial={{ transform: 'scale(1.7) rotate(-34deg)', opacity: 0 }}
        animate={{ transform: 'scale(1) rotate(-12deg)', opacity: 1 }}
        transition={timing(2.75, 0.55)}
      >
        <span>{issuer}</span>
        <span className="ea-postmark-date">{date}</span>
      </m.span>
    </span>
  );
};

const TomorrowLetter = () => {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [stage, setStage] = useState<Stage>('typing');
  const waitedRef = useRef({ step: '', ms: 0 });

  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();

  const timing = MOTION_CONFIG.letter;
  const cert = CERTIFICATIONS[index];
  const message = `${cert.name}\n(${cert.credentialId})`;
  const shown = reduceMotion ? message : message.slice(0, typed);
  const finished = shown.length === message.length;
  const swap = reduceMotion ? { duration: 0 } : { duration: 0.75, ease: EASE };

  useEffect(() => {
    if (!started || reduceMotion || !onScreen) return;

    let delay: number;
    let step: () => void;

    if (stage === 'typing' && typed < message.length) {
      const previous = message[typed - 1] ?? '';
      delay = timing.perCharacter + (/[,.]/.test(previous) ? timing.pauseAfterPunctuation : 0);
      step = () => setTyped((count) => count + 1);
    } else if (stage === 'typing') {
      delay = timing.beforeSeal;
      step = () => setStage('pressing');
    } else if (stage === 'pressing') {
      delay = timing.press;
      step = () => setStage('sealing');
    } else {
      delay = timing.sealHold;
      step = () => {
        setIndex((current) => (current + 1) % CERTIFICATIONS.length);
        setTyped(0);
        setStage('typing');
      };
    }

    const key = `${index}:${stage}:${typed}`;
    const waited = waitedRef.current.step === key ? waitedRef.current.ms : 0;
    const begun = performance.now() - waited;
    const timer = window.setTimeout(step, Math.max(0, delay * 1000 - waited));

    return () => {
      waitedRef.current = { step: key, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [started, reduceMotion, onScreen, index, stage, typed, message, timing]);

  return (
    <m.section
      aria-label={LETTER_DATA.eyebrow}
      className="ea-pad"
      initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
      animate={started ? { clipPath: 'inset(-10% -10% 0% -10%)' } : undefined}
      transition={reveal(reduceMotion, MOTION_CONFIG.delays.pad, 1.15)}
    >
      <p className="sr-only">
        {CERTIFICATIONS.map((c) => `${c.name} by ${c.issuer} (${c.date})`).join('; ')}
      </p>

      <div className="ea-pad-inner">
        <AnimatePresence mode="wait" initial={false}>
          {stage !== 'sealing' ? (
            <m.div
              key={`sheet-${index}`}
              className="ea-letter-sheet"
              initial={{ opacity: 0, transform: 'translateY(28px) rotate(-1.4deg)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) rotate(-1.4deg)' }}
              exit={{ opacity: 0, transform: 'translateY(40px) scale(0.94) rotate(-1.4deg)' }}
              transition={swap}
            >
              <p className="ea-letter-eyebrow">{LETTER_DATA.eyebrow}</p>
              <span aria-hidden className={cn('ea-letter-stamp', finished && 'is-ready', stage === 'pressing' && 'is-pressed')}>
                {LETTER_DATA.stamp}
              </span>
              <p className="ea-letter-greeting">
                {cert.issuer} · {cert.date}
              </p>
              <p aria-hidden className="ea-letter-field ea-letter-read">
                {shown}
                {stage === 'typing' && !reduceMotion && <span className="ea-letter-caret" />}
              </p>
              <div className="ea-letter-row">
                <p className="ea-letter-meta">
                  {LETTER_DATA.counter} {pad(index + 1)} / {pad(CERTIFICATIONS.length)}
                </p>
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ea-link text-ea-accent text-[11px] font-medium tracking-[0.14em] uppercase"
                >
                  Verify ↗
                </a>
              </div>
            </m.div>
          ) : (
            <m.div
              key={`envelope-${index}`}
              className="ea-letter-envelope-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: '70%', rotate: 8 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.6, 0, 0.35, 1] }}
            >
              <p className="ea-letter-eyebrow">
                {LETTER_DATA.sealing} · {cert.issuer}
              </p>
              <Envelope issuer={cert.issuer} date={cert.date.replace('Issued ', '')} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.section>
  );
};

/* ----------------------------- 3D Hardcover Project Carousel ----------------------------- */

const TURN_SPRING = { stiffness: 160, damping: 20, mass: 0.7 };
const OPEN_SPRING = { stiffness: 90, damping: 17, mass: 0.9 };
const REST = { rotateY: -24, rotateX: 6 };

const FeaturedBook = () => {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [cycled, setCycled] = useState(false);
  const [hovered, setHovered] = useState(false);

  const swapRef = useRef<number | null>(null);
  const shownRef = useRef<{ index: number; ms: number } | null>(null);

  const reduceMotion = useReduce();
  const started = useIntroStarted();
  const onScreen = useHeroOnScreen();
  const finePointer = useMediaQuery(MEDIA.finePointer);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const peek = useMotionValue(0);
  const openness = useMotionValue(0);
  const springX = useSpring(pointerX, TURN_SPRING);
  const springY = useSpring(pointerY, TURN_SPRING);
  const springPeek = useSpring(peek, TURN_SPRING);
  const springOpen = useSpring(openness, OPEN_SPRING);

  const rotateY = useTransform(
    [springX, springOpen],
    ([x, o]: number[]) => (REST.rotateY + x * MOTION_CONFIG.bookTilt) * (1 - o) + x * 3 * o
  );

  const rotateX = useTransform(
    [springY, springOpen],
    ([y, o]: number[]) => (REST.rotateX - y * MOTION_CONFIG.bookTilt * 0.5) * (1 - o) - y * 2 * o
  );

  const shiftX = useTransform(springOpen, (value) => `${value * 50}%`);
  const scale = useTransform(springOpen, (value) => 1 + value * 0.2);
  const shadowScale = useTransform(springOpen, (value) => 1 + value * 1.1);

  const coverRotate = useTransform(
    [springPeek, springOpen],
    ([p, o]: number[]) => -Math.max(p * MOTION_CONFIG.bookOpen, o * 178)
  );

  const turnActive = finePointer && !reduceMotion;
  const { delays } = MOTION_CONFIG;
  const book = FEATURED_BOOKS[index];
  const CoverArt = COVER_ART[book.art];

  const coverStyle = {
    rotateY,
    rotateX,
    x: shiftX,
    scale,
    '--ea-cover': book.colors.cover,
    '--ea-cover-type': book.colors.type,
    '--ea-spine': book.colors.spine
  } as MotionStyle;

  const closeBook = () => {
    setOpen(false);
    openness.set(0);
  };

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeBook();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  useEffect(() => {
    return () => {
      if (swapRef.current) window.clearTimeout(swapRef.current);
    };
  }, []);

  const handleClick = () => {
    peek.set(0);
    if (!open) {
      setOpen(true);
      if (reduceMotion) springOpen.jump(1);
      openness.set(1);
      return;
    }

    closeBook();
    if (reduceMotion) springOpen.jump(0);

    swapRef.current = window.setTimeout(
      () => {
        setCycled(true);
        setIndex((current) => (current + 1) % FEATURED_BOOKS.length);
      },
      reduceMotion ? 0 : 650
    );
  };

  useEffect(() => {
    if (!started || hovered || open || reduceMotion || !onScreen) return;

    const shown = shownRef.current?.index === index ? shownRef.current.ms : 0;
    const begun = performance.now() - shown;

    const timer = window.setTimeout(
      () => {
        setCycled(true);
        setIndex((current) => (current + 1) % FEATURED_BOOKS.length);
      },
      Math.max(0, MOTION_CONFIG.bookCycle * 1000 - shown)
    );

    return () => {
      shownRef.current = { index, ms: performance.now() - begun };
      window.clearTimeout(timer);
    };
  }, [started, hovered, open, reduceMotion, onScreen, index]);

  useEffect(() => {
    shownRef.current = null;
  }, [hovered, open]);

  const handlePointerEnter = () => {
    setHovered(true);
    if (turnActive && !open) peek.set(1);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!turnActive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
    peek.set(0);
  };

  const handleNavigateProjects = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector(BOOK_CARD.href);
    if (target) {
      const elementPosition = target.getBoundingClientRect().top;
      window.scrollTo({ top: elementPosition + window.pageYOffset - 80, behavior: 'smooth' });
    }
  };

  return (
    <figure className="ea-book">
      <m.button
        type="button"
        aria-expanded={open}
        aria-label={`${open ? BOOK_CARD.close : BOOK_CARD.open} ${book.title}`}
        className="ea-book-frame block w-full overflow-hidden"
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={started ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={reveal(reduceMotion, delays.book, 1.05)}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      >
        <span aria-hidden className="ea-book-stage">
          <m.span className="ea-book-shadow" style={{ scaleX: shadowScale }} />

          <AnimatePresence initial={false}>
            <m.span
              key={index}
              className="ea-book-slot"
              initial={{ transform: 'translateX(100%)' }}
              animate={{ transform: 'translateX(0%)' }}
              exit={{ transform: 'translateX(-100%)' }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              <m.span
                className="ea-book-3d"
                style={coverStyle}
                initial={cycled ? false : { y: '18%', opacity: 0 }}
                animate={started ? { y: '0%', opacity: 1 } : undefined}
                transition={reveal(reduceMotion, delays.book + 0.35, 1.1)}
              >
                <span className="ea-book-back" />
                <span className="ea-book-edge" />
                <span className="ea-book-spine">
                  <span>{book.title}</span>
                </span>
                <span className="ea-book-page">
                  <span className="ea-book-page-text">{book.text}</span>
                  <span className="ea-book-folio">{pad(index + 1)}</span>
                </span>
                <span className="ea-book-hinge">
                  <m.span className="ea-book-cover" style={{ rotateY: coverRotate }}>
                    <span className="ea-book-cover-front">
                      <CoverArt className="ea-book-art" />
                      <span className="ea-book-title font-ea-display">
                        {book.coverLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                      <span className="ea-book-byline">
                        <span>{`${NAME.first} ${NAME.last}`.trim()}</span>
                      </span>
                    </span>
                    <span className="ea-book-cover-inside">
                      <span className="ea-book-page-chapter">{book.chapter}</span>
                      <span className="ea-book-inside-title font-ea-display">{book.chapterTitle}</span>
                    </span>
                  </m.span>
                </span>
              </m.span>
            </m.span>
          </AnimatePresence>
        </span>
      </m.button>
      <p className="sr-only" aria-live="polite">
        {open ? `${book.title}. ${book.chapter}: ${book.chapterTitle}. ${book.text}` : ''}
      </p>

      <figcaption className="ea-book-caption flex items-center gap-3">
        <m.span
          className="ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap"
          initial={{ opacity: 0, transform: 'translateX(-12px)' }}
          animate={started ? { opacity: 1, transform: 'translateX(0px)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.45, 0.8)}
        >
          <m.span
            key={index}
            className="block"
            initial={{ opacity: 0, transform: 'translateY(6px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
          >
            {book.label}
          </m.span>
        </m.span>
        <m.span
          className="ea-book-topics text-ea-muted text-[13px] whitespace-nowrap"
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.6, 0.8)}
        >
          <m.span
            key={index}
            className="block"
            initial={{ opacity: 0, transform: 'translateY(6px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
          >
            {book.topics.map((topic, position) => (
              <Fragment key={topic}>
                {position > 0 && (
                  <span aria-hidden className="text-ea-accent">
                    {' / '}
                  </span>
                )}
                {topic}
              </Fragment>
            ))}
          </m.span>
        </m.span>
        <m.a
          href={BOOK_CARD.href}
          onClick={handleNavigateProjects}
          aria-label={`Explore ${book.title} in Projects`}
          className="ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2"
          initial={{ transform: 'scale(0) rotate(-90deg)' }}
          animate={started ? { transform: 'scale(1) rotate(0deg)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.7, 0.7)}
        >
          <span className="ea-cta-mark ea-cta-diagonal">
            <ArrowUpRightIcon aria-hidden className="ea-cta-arrow ea-cta-arrow-out" strokeWidth={2} />
            <ArrowUpRightIcon aria-hidden className="ea-cta-arrow ea-cta-arrow-in" strokeWidth={2} />
          </span>
        </m.a>
      </figcaption>
    </figure>
  );
};

/* ----------------------------- Editorial Hero Composition ----------------------------- */

const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 };
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 };

const BLOCK_CSS = `
[data-slot='elias'],
.ea-hero {
  --color-ea-page: transparent;
  --color-ea-surface: #07090e;
  --color-ea-accent: #22d3ee;
  --color-ea-ink: #f8fafc;
  --color-ea-muted: #94a3b8;
  --color-ea-paper: rgba(14, 17, 23, 0.76);
  --color-ea-sheet: rgba(14, 17, 23, 0.88);
  --color-ea-sheet-edge: rgba(34, 211, 238, 0.22);
  --color-ea-border: rgba(255, 255, 255, 0.10);

  --font-ea-display: 'Inter', 'Sora', ui-sans-serif, system-ui, sans-serif;
  --font-ea-sans: 'Figtree', 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-mono: 'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace;
}

html.light [data-slot='elias'],
html.light .ea-hero {
  --color-ea-surface: #f3f5f8;
  --color-ea-accent: #0891b2;
  --color-ea-ink: #0f172a;
  --color-ea-muted: #475569;
  --color-ea-paper: rgba(255, 255, 255, 0.86);
  --color-ea-sheet: rgba(255, 255, 255, 0.94);
  --color-ea-sheet-edge: rgba(8, 145, 178, 0.22);
  --color-ea-border: rgba(15, 23, 42, 0.12);
}

.bg-ea-page { background-color: var(--color-ea-page); }
.bg-ea-surface { background-color: var(--color-ea-surface); }
.bg-ea-ink { background-color: var(--color-ea-ink); }
.bg-ea-accent { background-color: var(--color-ea-accent); }
.text-ea-surface { color: var(--color-ea-surface); }
.text-ea-ink { color: var(--color-ea-ink); }
.text-ea-ink\\/70 { color: color-mix(in oklab, var(--color-ea-ink) 70%, transparent); }
.text-ea-accent { color: var(--color-ea-accent); }
.text-ea-muted { color: var(--color-ea-muted); }
.border-ea-accent { border-color: var(--color-ea-accent); }
.ring-ea-surface { --tw-ring-color: var(--color-ea-surface); }
.font-ea-display { font-family: var(--font-ea-display); }
.font-ea-sans { font-family: var(--font-ea-sans); }
.font-ea-mono { font-family: var(--font-ea-mono); }

.ea-hero {
  --ea-gutter: 16px;
  --ea-nav-h: 64px;
  --ea-w: min(100cqw - 2 * var(--ea-gutter), 1540px);
  container-type: inline-size;
  min-height: 100svh;
  padding-top: var(--ea-nav-h);
  overflow: clip;
}

@media (min-width: 640px) {
  .ea-hero { --ea-gutter: 24px; }
}

@media (min-width: 1024px) {
  .ea-hero { --ea-gutter: 32px; }
}

.ea-wrap {
  width: var(--ea-w);
  margin-inline: auto;
}

.ea-cta-mark {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--ea-cta-mark, 28px);
  height: var(--ea-cta-mark, 28px);
  overflow: hidden;
  border-radius: 50%;
  background: var(--color-ea-accent);
  color: var(--color-ea-surface);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow {
  position: absolute;
  width: 44%;
  height: 44%;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow-in { transform: translate(-160%, 160%); }

.ea-stage {
  padding-block: 12px 40px;
}

.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'figure'
    'intro'
    'pad'
    'book'
    'socials';
  row-gap: 40px;
}

.ea-figure {
  grid-area: figure;
  position: relative;
  container-type: inline-size;
}

.ea-layer { display: contents; }

.ea-ink-first,
.ea-ink-last {
  color: var(--color-ea-accent);
  filter: url(#ea-ink-outline);
}

.ea-ink-last {
  color: var(--color-ea-ink);
}

.ea-ink-portrait {
  filter: url(#ea-ink-duotone);
}

.ea-name {
  position: relative;
  display: flex;
  flex-direction: column;
  line-height: 0.82;
}

.ea-name-first,
.ea-name-last {
  letter-spacing: 0.02em;
}

.ea-name {
  --ea-mask-top: 0.015em;
  --ea-mask-bottom: 0.015em;
}

.ea-letter-mask {
  clip-path: inset(var(--ea-mask-top) -0.25em var(--ea-mask-bottom) -0.25em);
}

.ea-name-first {
  font-size: 27cqw;
  margin-left: -0.039em;
}

.ea-name-last {
  align-self: flex-end;
  font-size: 18.8cqw;
  margin-right: -0.05em;
}

.ea-figure::after {
  content: '';
  display: block;
  width: 68cqw;
  height: 58cqw;
  margin: 4cqw 0 0 auto;
  border-radius: 14px 14px 0 0;
  background: var(--color-ea-paper);
  border: 1px solid var(--color-ea-border);
  border-bottom: 0;
  backdrop-filter: blur(18px);
}

.ea-portrait {
  position: absolute;
  z-index: 1;
  top: 10cqw;
  left: -3cqw;
  height: calc(100% - 10cqw);
  width: auto;
  max-width: none;
}

.ea-intro { grid-area: intro; }

.ea-intro-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75em;
  font-size: 11px;
  letter-spacing: 0.2em;
  margin-bottom: 14px;
}

.ea-intro-headline {
  font-size: 24px;
  line-height: 1.14;
  letter-spacing: -0.01em;
  margin-bottom: 22px;
}

.ea-intro-rule {
  width: 52px;
  height: 2px;
  margin-bottom: 22px;
  box-shadow: 0 0 12px color-mix(in oklab, var(--color-ea-accent) 55%, transparent);
}

.ea-intro-description {
  max-width: 280px;
  font-size: 15px;
  line-height: 1.55;
}

.ea-book { grid-area: book; }

.ea-book-frame {
  position: relative;
  aspect-ratio: 324 / 207;
  border-radius: 14px;
  background: var(--color-ea-paper);
  border: 1px solid var(--color-ea-border);
  backdrop-filter: blur(18px);
  container-type: size;
}

.ea-book-caption { margin-top: 12px; }
.ea-socials { grid-area: socials; }

@media (min-width: 640px) {
  .ea-canvas {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'figure figure'
      'intro book'
      'pad pad'
      'socials socials';
    column-gap: 32px;
  }

  .ea-figure::after { height: 48cqw; }
}

.ea-pad {
  grid-area: pad;
  position: relative;
}

.ea-pad-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 320px;
}

.ea-letter-sheet,
.ea-letter-envelope-view {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.ea-letter-sheet {
  padding: 24px 22px 18px;
  border-radius: 12px;
  background: var(--color-ea-sheet);
  border: 1px solid var(--color-ea-sheet-edge);
  backdrop-filter: blur(20px);
  box-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.55);
}

.ea-letter-eyebrow {
  padding-right: 64px;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.ea-letter-stamp {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 74px;
  height: 74px;
  padding: 0 0 0 0.16em;
  border: 2px solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 10px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: pre-line;
  transform: rotate(12deg);
  opacity: 0.35;
  transition:
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s,
    color 0.3s,
    opacity 0.4s;
}

.ea-letter-stamp.is-ready { opacity: 1; }

.ea-letter-stamp.is-pressed {
  background: var(--color-ea-accent);
  color: var(--color-ea-surface);
  transform: rotate(0deg) scale(0.86);
}

.ea-letter-greeting {
  display: block;
  margin-top: 18px;
  color: var(--color-ea-accent);
  font-family: var(--font-ea-mono);
  font-size: 16px;
}

.ea-letter-field {
  flex: 1;
  width: 100%;
  min-height: 78px;
  margin-top: 6px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ea-ink);
  font-family: var(--font-ea-mono);
  font-size: 15px;
  line-height: 1.6;
  outline: none;
}

.ea-letter-read { white-space: pre-wrap; }

.ea-letter-caret {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  margin-left: 2px;
  background: var(--color-ea-accent);
  vertical-align: -0.2em;
  animation: ea-caret 1s steps(2, jump-none) infinite;
}

@keyframes ea-caret {
  50% { opacity: 0; }
}

.ea-letter-meta {
  margin-top: auto;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ea-letter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: auto;
}

.ea-letter-row .ea-letter-meta {
  margin-top: 0;
}

.ea-letter-envelope-view {
  align-items: center;
  justify-content: center;
  gap: 18px;
  text-align: center;
}

.ea-letter-envelope-view .ea-letter-eyebrow { padding-right: 0; }

.ea-envelope {
  position: relative;
  display: block;
  width: min(100%, 300px);
  aspect-ratio: 1.62;
  border-radius: 8px;
  background: #161b26;
  border: 1px solid rgba(34, 211, 238, 0.22);
  box-shadow: 0 22px 40px -22px rgb(0 0 0 / 0.75);
  container-type: inline-size;
  perspective: 900px;
}

html.light .ea-envelope {
  background: #e6e9f0;
  border-color: rgba(8, 145, 178, 0.25);
}

.ea-envelope > span { position: absolute; }

.ea-envelope-letter {
  inset: 6% 7% auto;
  height: 86%;
  border-radius: 4px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(34 211 238 / 0.28) 9cqw 9.6cqw) 12% 22% / 62% 40% no-repeat,
    #0e1117;
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.35);
}

html.light .ea-envelope-letter {
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(8 145 178 / 0.28) 9cqw 9.6cqw) 12% 22% / 62% 40% no-repeat,
    #ffffff;
}

.ea-envelope-side {
  inset: 0;
  border-radius: 8px;
  background: #1b2230;
}

html.light .ea-envelope-side { background: #edf0f6; }

.ea-envelope-left { clip-path: polygon(0 0, 52% 56%, 0 100%); }
.ea-envelope-right { clip-path: polygon(100% 0, 48% 56%, 100% 100%); }

.ea-envelope-bottom {
  inset: 0;
  border-radius: 8px;
  background: #202838;
  clip-path: polygon(0 100%, 50% 47%, 100% 100%);
}

html.light .ea-envelope-bottom { background: #f8fafc; }

.ea-envelope-flap {
  inset: 0 0 auto;
  height: 60%;
  filter: drop-shadow(0 3px 4px rgb(0 0 0 / 0.35));
  transform-origin: top center;
}

.ea-envelope-flap-shape {
  position: absolute;
  inset: 0;
  border-radius: 8px 8px 0 0;
  background: linear-gradient(to bottom, #131823, #1e2636);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

html.light .ea-envelope-flap-shape {
  background: linear-gradient(to bottom, #dbe2ee, #e9eef7);
}

.ea-wax-seal {
  top: 60%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 17cqw;
  aspect-ratio: 1;
  margin: -8.5cqw 0 0 -8.5cqw;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #67e8f9, #22d3ee 55%, #7e22ce);
  box-shadow: 0 4px 12px rgb(34 211 238 / 0.4), inset 0 0 0 0.9cqw rgb(255 255 255 / 0.22);
  color: #07090e;
  font-size: 7.2cqw;
  font-weight: 900;
  line-height: 1;
}

.ea-postmark {
  right: 7%;
  bottom: 9%;
  display: grid;
  place-items: center;
  align-content: center;
  width: 23cqw;
  aspect-ratio: 1;
  border: 0.5cqw solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 2.5cqw;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.9;
}

.ea-postmark::before {
  content: '';
  position: absolute;
  inset: 7%;
  border: 0.25cqw solid currentColor;
  border-radius: 50%;
}

.ea-postmark::after {
  content: '';
  position: absolute;
  top: 30%;
  right: 100%;
  width: 26cqw;
  height: 40%;
  background: repeating-linear-gradient(to bottom, currentColor 0 0.4cqw, transparent 0.4cqw 2.2cqw);
  opacity: 0.7;
}

.ea-postmark-date {
  font-family: var(--font-ea-mono);
  font-weight: 400;
  letter-spacing: 0.04em;
}

/* Landscape wide composition (>=1024px & >=5:4) */
@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .ea-hero {
    display: grid;
    grid-template-rows: 1fr;
  }

  .ea-stage {
    position: relative;
    min-height: calc(var(--ea-w) * 620 / 1540 + 24px);
    padding: 0;
  }

  .ea-canvas {
    --ea-u: max(min(100cqw / 1280, (100cqh - 16px) / 620), 100cqw / 1460);
    --ea-slack: max(0px, 100cqh - 650 * var(--ea-u));
    --ea-head: calc(46 * var(--ea-u));
    --ea-portrait-max: max(730 * var(--ea-u), 600px);

    --ea-portrait-left: max(100cqw - 980 * var(--ea-u), 260px);
    --ea-top: max(4 * var(--ea-u) + var(--ea-slack) * 0.08, 100cqh - var(--ea-portrait-max) - var(--ea-head));
    --ea-portrait-h: min(100cqh - var(--ea-top) - var(--ea-head), var(--ea-portrait-max));
    --ea-last-top: calc(var(--ea-top) + 252 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 408 * var(--ea-u));
    position: absolute;
    inset: 0;
    display: block;
    container-type: size;
  }

  .ea-figure { display: contents; }

  .ea-layer {
    position: absolute;
    inset: 0;
    display: block;
    pointer-events: none;
  }

  .ea-layer-name { z-index: 0; }
  .ea-layer-portrait { z-index: 2; }

  .ea-layer-base {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      transparent calc(var(--ea-spot-r, 0px) - 1px),
      #000 calc(var(--ea-spot-r, 0px) + 1px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-layer-ink {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      #000 calc(var(--ea-spot-r, 0px) + 1px),
      transparent calc(var(--ea-spot-r, 0px) + 2px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-name {
    --ea-mask-top: 0.115em;
    --ea-mask-bottom: 0.115em;
    position: static;
    display: block;
    line-height: 1;
  }

  .ea-name-first,
  .ea-name-last {
    position: absolute;
    white-space: nowrap;
  }

  .ea-name-first {
    top: calc(var(--ea-top) - 0.136em);
    left: -0.039em;
    margin: 0;
    font-size: calc(320 * var(--ea-u));
  }

  .ea-name-last {
    top: calc(var(--ea-last-top) - 0.136em);
    right: -0.05em;
    margin: 0;
    font-size: calc(198 * var(--ea-u));
  }

  .ea-figure::after { display: none; }

  .ea-pad {
    position: absolute;
    z-index: 1;
    top: calc(var(--ea-last-base) + 12 * var(--ea-u));
    left: calc(600 * var(--ea-u));
    width: calc(100% - 600 * var(--ea-u));
    height: calc(100% - var(--ea-last-base) - 12 * var(--ea-u));
  }

  .ea-pad-inner {
    min-height: 0;
    padding: calc(10 * var(--ea-u)) calc(12 * var(--ea-u)) calc(10 * var(--ea-u))
      max(
        110 * var(--ea-u),
        var(--ea-portrait-left) + var(--ea-portrait-h) * 730 / 844 - 600 * var(--ea-u) + 14px + 18 * var(--ea-u)
      );
  }

  .ea-letter-sheet {
    padding: calc(20 * var(--ea-u)) calc(22 * var(--ea-u)) calc(16 * var(--ea-u));
    border-radius: 12px;
  }

  .ea-letter-eyebrow,
  .ea-letter-meta {
    font-size: max(10px, 11 * var(--ea-u));
  }

  .ea-letter-stamp {
    top: calc(14 * var(--ea-u));
    right: calc(16 * var(--ea-u));
    width: max(60px, 72 * var(--ea-u));
    height: max(60px, 72 * var(--ea-u));
    font-size: max(8.5px, 9.5 * var(--ea-u));
  }

  .ea-letter-greeting {
    margin-top: calc(14 * var(--ea-u));
    font-size: max(13px, 16 * var(--ea-u));
  }

  .ea-letter-field {
    min-height: 0;
    font-size: max(13px, 15 * var(--ea-u));
  }

  .ea-envelope {
    width: min(100%, 300 * var(--ea-u));
  }

  .ea-portrait {
    z-index: 2;
    top: calc(100% - var(--ea-portrait-h));
    left: var(--ea-portrait-left);
    height: var(--ea-portrait-h);
  }

  .ea-intro {
    position: absolute;
    z-index: 3;
    top: calc(var(--ea-last-top) + 36 * var(--ea-u));
    left: 0;
    width: calc(275 * var(--ea-u));
  }

  .ea-intro-roles {
    gap: 0.4em 0.55em;
    font-size: max(10.5px, 11.5 * var(--ea-u));
    letter-spacing: 0.15em;
    margin-bottom: calc(16 * var(--ea-u));
  }

  .ea-intro-headline {
    font-size: max(20px, 27 * var(--ea-u));
    line-height: 1.12;
    margin-bottom: calc(22 * var(--ea-u));
  }

  .ea-intro-rule {
    width: calc(56 * var(--ea-u));
    margin-bottom: calc(22 * var(--ea-u));
  }

  .ea-intro-description {
    max-width: calc(265 * var(--ea-u));
    font-size: max(14px, 16 * var(--ea-u));
    line-height: 1.55;
    text-wrap: pretty;
  }

  .ea-book {
    position: absolute;
    z-index: 1;
    top: calc(var(--ea-top) + 6 * var(--ea-u));
    right: 0;
    width: calc(368 * var(--ea-u));
  }

  .ea-book-frame {
    border-radius: calc(14 * var(--ea-u));
    height: calc(214 * var(--ea-u));
    aspect-ratio: auto;
  }

  .ea-book-caption {
    gap: calc(10 * var(--ea-u));
    margin-top: calc(8 * var(--ea-u));
  }

  .ea-book-label { font-size: max(12.5px, 14.5 * var(--ea-u)); }
  .ea-book-topics { font-size: max(11px, 12.5 * var(--ea-u)); }

  .ea-socials {
    position: absolute;
    z-index: 3;
    font-size: max(13.5px, 14 * var(--ea-u));
    top: max(var(--ea-last-top) + 36 * var(--ea-u) + max(290 * var(--ea-u), 270px), 100% - 64 * var(--ea-u) - 32px);
    left: 0;
  }
}

.ea-link { position: relative; }

.ea-book-arrow .ea-cta-mark {
  --ea-cta-mark: clamp(22px, 28 * var(--ea-u, 1px), 28px);
}

@media (hover: hover) {
  .ea-link::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    bottom: calc(50% - 0.95em);
    height: 1px;
    background: var(--color-ea-accent);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ea-link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

.ea-splash-name {
  width: min(88vw, 130svh);
  max-height: 70%;
  height: auto;
  overflow: visible;
}

@media (prefers-reduced-motion: reduce) {
  .ea-splash { display: none; }
}

.ea-has-cursor,
.ea-has-cursor * {
  cursor: none;
}

.ea-book-slot {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

.ea-book-stage {
  position: absolute;
  inset: 0;
  text-align: left;
  display: grid;
  place-items: center;
  perspective: 900px;
}

.ea-book-shadow {
  position: absolute;
  bottom: 9cqh;
  width: 46cqh;
  height: 7cqh;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(34 211 238 / 0.25), transparent);
  filter: blur(4px);
}

.ea-book-3d {
  --ea-book-depth: 9cqh;
  position: relative;
  display: block;
  height: 74cqh;
  aspect-ratio: 0.72;
  transform-style: preserve-3d;
}

.ea-book-3d > span { position: absolute; }

.ea-book-back {
  display: block;
  inset: 0;
  border-radius: 2px 5px 5px 2px;
  background: color-mix(in srgb, var(--ea-cover, #0e1117) 78%, black);
  transform: translateZ(calc(var(--ea-book-depth) / -2));
}

.ea-book-edge {
  display: block;
  top: 2%;
  right: 0;
  width: var(--ea-book-depth);
  height: 96%;
  background: repeating-linear-gradient(to right, #e2e8f0 0 1.5px, #94a3b8 1.5px 2.5px);
  transform: translateX(50%) rotateY(90deg);
}

.ea-book-spine {
  top: 0;
  left: 0;
  width: var(--ea-book-depth);
  height: 100%;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--ea-spine, var(--color-ea-accent));
  transform: translateX(-50%) rotateY(-90deg);
}

.ea-book-spine > span {
  color: #07090e;
  font-size: 3.4cqh;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(90deg);
}

.ea-book-page {
  inset: 2% 3% 2% 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 10% 0 14%;
  background: linear-gradient(to right, rgb(0 0 0 / 0.25), transparent 14%), #111827;
  transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px));
}

.ea-book-page-chapter {
  color: var(--color-ea-accent);
  font-size: 3cqh;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ea-book-page-text {
  color: #e2e8f0;
  font-size: 3.6cqh;
  line-height: 1.5;
}

.ea-book-folio {
  position: absolute;
  bottom: 6%;
  left: 0;
  right: 0;
  color: #94a3b8;
  font-size: 3cqh;
  text-align: center;
}

.ea-book-hinge {
  inset: 0;
  transform: translateZ(calc(var(--ea-book-depth) / 2));
  transform-style: preserve-3d;
}

.ea-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
}

.ea-book-cover-front,
.ea-book-cover-inside {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
}

.ea-book-cover-front {
  justify-content: space-between;
  padding: 11% 10% 9%;
  border-radius: 2px 5px 5px 2px;
  overflow: hidden;
  background: var(--ea-cover, #0e1117);
  color: var(--ea-cover-type, #f8fafc);
  box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.16);
}

.ea-book-cover-inside {
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 12%;
  border-radius: 5px 2px 2px 5px;
  background: linear-gradient(to left, rgb(0 0 0 / 0.25), transparent 14%), #111827;
  transform: rotateY(180deg);
}

.ea-book-inside-title {
  color: #f8fafc;
  font-size: 7.4cqh;
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-title {
  font-size: 7.4cqh;
  font-weight: 900;
  line-height: 0.94;
  letter-spacing: -0.025em;
  text-transform: uppercase;
}

.ea-book-byline {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  font-size: 2.7cqh;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ea-book-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.ea-book-title,
.ea-book-byline {
  position: relative;
}

@media (prefers-reduced-motion: reduce) {
  .ea-letter-caret { animation: none; }
}
`;

export default function Hero({ onDownloadCV }: HeroProps) {
  const [opened, setOpened] = useState(false);
  const [spotReady, setSpotReady] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const spotOpenRef = useRef(false);

  const reduceMotion = useReduce();
  const finePointer = useMediaQuery(MEDIA.finePointer);
  const composition = useMediaQuery(MEDIA.composition);
  const mediaReduced = useMediaQuery(MEDIA.reducedMotion);
  const prefersReduced = mediaReduced;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const depthX = useSpring(pointerX, DEPTH_SPRING);
  const depthY = useSpring(pointerY, DEPTH_SPRING);

  const firstX = useTransform(depthX, (value) => value * -MOTION_CONFIG.depth.first);
  const firstY = useTransform(depthY, (value) => value * -MOTION_CONFIG.depth.first * 0.4);
  const lastX = useTransform(depthX, (value) => value * -MOTION_CONFIG.depth.last);
  const lastY = useTransform(depthY, (value) => value * -MOTION_CONFIG.depth.last * 0.3);
  const portraitX = useTransform(depthX, (value) => value * MOTION_CONFIG.depth.portrait);

  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotRadius = useMotionValue(0);
  const spotCentreX = useSpring(spotX, SPOT_SPRING);
  const spotCentreY = useSpring(spotY, SPOT_SPRING);
  const spotXVar = useMotionTemplate`${spotCentreX}px`;
  const spotYVar = useMotionTemplate`${spotCentreY}px`;
  const spotRadiusVar = useMotionTemplate`${spotRadius}px`;

  const { delays, spotlight } = MOTION_CONFIG;
  const depthActive = finePointer && !reduceMotion;
  const spotActive = depthActive && composition && spotReady;
  const started = opened || prefersReduced;
  const cursorActive = finePointer && !prefersReduced;

  const spotStyle = {
    '--ea-spot-x': spotXVar,
    '--ea-spot-y': spotYVar,
    '--ea-spot-r': spotRadiusVar
  } as MotionStyle;

  useEffect(() => {
    if (!started) return;
    const timer = window.setTimeout(() => setSpotReady(true), spotlight.readyAfter * 1000);
    return () => window.clearTimeout(timer);
  }, [started, spotlight.readyAfter]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let visible = true;
    const update = () => setOnScreen(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    observer.observe(section);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const handleSplashOpen = useCallback(() => setOpened(true), []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!depthActive) return;

    pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1);

    if (!spotActive || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (!spotOpenRef.current) {
      spotOpenRef.current = true;
      if (spotRadius.get() < 1) {
        spotCentreX.jump(x);
        spotCentreY.jump(y);
      }
      animate(spotRadius, spotlight.radius, { duration: 0.6, ease: EASE });
    }

    spotX.set(x);
    spotY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    spotOpenRef.current = false;
    animate(spotRadius, 0, { duration: 0.45, ease: EASE });
  };

  return (
    <LazyMotion features={domAnimation}>
      <style>{BLOCK_CSS}</style>
      <section
        ref={sectionRef}
        id="top"
        data-slot="elias"
        aria-label={PERSONAL_INFO.name}
        className={cn('ea-hero bg-ea-page text-ea-ink font-ea-sans relative', cursorActive && 'ea-has-cursor')}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <AuthorInkFilters />
        {cursorActive && <InkCursor />}
        {!prefersReduced && <InkSplash onOpen={handleSplashOpen} />}

        <IntroContext.Provider value={started}>
          <div className="ea-wrap ea-stage">
            <m.div ref={canvasRef} className="ea-canvas" style={spotStyle}>
              <div className="ea-figure">
                <div className="ea-layer ea-layer-name ea-layer-base">
                  <h1 className="ea-name font-ea-display font-black uppercase">
                    <span className="sr-only">{PERSONAL_INFO.name}</span>

                    <m.span className="ea-name-first text-ea-accent" style={{ x: firstX, y: firstY }}>
                      <MaskedWord text={NAME.first} delay={delays.first} from="below" />
                    </m.span>
                    <m.span className="ea-name-last text-ea-ink" style={{ x: lastX, y: lastY }}>
                      <MaskedWord text={NAME.last} delay={delays.last} from="above" reverse />
                    </m.span>
                  </h1>
                </div>

                {spotActive && (
                  <div aria-hidden className="ea-layer ea-layer-name ea-layer-ink">
                    <div className="ea-name font-ea-display font-black uppercase">
                      <m.span className="ea-name-first ea-ink-first" style={{ x: firstX, y: firstY }}>
                        {NAME.first}
                      </m.span>
                      <m.span className="ea-name-last ea-ink-last" style={{ x: lastX, y: lastY }}>
                        {NAME.last}
                      </m.span>
                    </div>
                  </div>
                )}

                <div className="ea-layer ea-layer-portrait ea-layer-base">
                  <m.img
                    src={cutoutPortrait}
                    alt={PERSONAL_INFO.name}
                    width={730}
                    height={844}
                    fetchPriority="high"
                    decoding="async"
                    className="ea-portrait origin-bottom"
                    style={{ x: portraitX }}
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                    animate={started ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
                    transition={reveal(reduceMotion, delays.portrait, 1.3)}
                  />
                </div>

                {spotActive && (
                  <div aria-hidden className="ea-layer ea-layer-portrait ea-layer-ink">
                    <m.img
                      src={cutoutPortrait}
                      alt=""
                      width={730}
                      height={844}
                      decoding="async"
                      className="ea-portrait ea-ink-portrait"
                      style={{ x: portraitX }}
                    />
                  </div>
                )}
              </div>

              <AuthorIntro />
              <OnScreenContext.Provider value={onScreen}>
                <TomorrowLetter />
                <FeaturedBook />
              </OnScreenContext.Provider>
              <SocialLinks onDownloadCV={onDownloadCV} />
            </m.div>
          </div>
        </IntroContext.Provider>
      </section>
    </LazyMotion>
  );
}
