import { useEffect, useState, useRef } from 'react';

export default function CursorEffect() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInHero, setIsInHero] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Use values for smooth lagging animation
  const scaleRef = useRef(1);

  useEffect(() => {
    // Media query to check if it has pointer or hover capability
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsMobile(!mediaQuery.matches);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      const target = e.target as Element | null;
      setIsInHero(!!target?.closest("[data-slot='elias']"));
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('clickable')
      ) {
        setIsHovered(true);
        scaleRef.current = 1.6;
      } else {
        setIsHovered(false);
        scaleRef.current = 1.0;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleHoverStart);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleHoverStart);
    };
  }, []);

  // Soft trail following position with linear interpolation
  useEffect(() => {
    if (isMobile || !isVisible) return;

    let animFrame: number;
    const follow = () => {
      setTrail((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animFrame = requestAnimationFrame(follow);
    };

    animFrame = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(animFrame);
  }, [position, isMobile, isVisible]);

  if (isMobile || !isVisible || isInHero) return null;

  return (
    <>
      {/* Outer Glow Tracer Ring */}
      <div
        className="fixed pointer-events-none z-50 rounded-full border border-cyan-400/40 bg-cyan-400/5 mix-blend-screen transition-transform duration-150 ease-out"
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          width: '32px',
          height: '32px',
          marginLeft: '-16px',
          marginTop: '-16px',
          transform: `scale(${scaleRef.current})`,
          boxShadow: isHovered ? '0 0 15px rgba(34, 211, 238, 0.4)' : 'none',
        }}
      />
      {/* Inner Pinpoint */}
      <div
        className="fixed pointer-events-none z-50 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] mix-blend-screen"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          marginLeft: '-3px',
          marginTop: '-3px',
        }}
      />
    </>
  );
}
