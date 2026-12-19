import React, { useState, useEffect, useRef } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import { useTheme } from '../context/ThemeContext';

interface HeroProps {
  scroll: LocomotiveScroll | null;
}

const Hero: React.FC<HeroProps> = ({ scroll }) => {
  const { theme } = useTheme();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [allowPointerParallax, setAllowPointerParallax] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setAllowPointerParallax(finePointer && !reducedMotion);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!allowPointerParallax || !sectionRef.current) return;
      const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      setMousePos({ x, y });
    };

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const windowHeight = window.innerHeight;
      setScrollProgress(Math.min(scrolled / windowHeight, 1));
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    if (scroll && typeof (scroll as any).on === 'function') {
      try {
        (scroll as any).on('scroll', (args: any) => {
          const scrolled = args?.scroll?.y ?? window.scrollY;
          const windowHeight = window.innerHeight;
          setScrollProgress(Math.min(scrolled / windowHeight, 1));
        });
      } catch (e) {
        window.addEventListener('scroll', handleScroll);
      }
    } else {
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scroll, allowPointerParallax]);

  const isLantern = theme === 'green-lantern';
  const isPanther = theme === 'black-panther';
  const isGotham = theme === 'batman-crimson';

  const heroRainStreaks = React.useMemo(() => {
    return Array.from({ length: 34 }).map((_, i) => ({
      id: i,
      left: (i * 2.95 + 1) % 98,
      height: 30 + (i % 5) * 14,
      duration: 1.9 + (i % 4) * 0.45,
      delay: (i * 0.27) % 2.4,
      crimson: i % 3 === 0 || i % 7 === 0,
      opacity: i % 3 === 0 ? 0.5 : 0.22,
    }));
  }, []);

  const lanternParticles = React.useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      left: (i * 6.3 + 4) % 94,
      top: 18 + ((i * 17) % 68),
      size: i % 3 === 0 ? 4 : i % 2 === 0 ? 3 : 2,
      duration: 4.5 + (i % 4) * 1.1,
      delay: (i * 0.45) % 4,
      bright: i % 3 === 0,
    }));
  }, []);

  // Spider-Man Cobweb Generator
  const radialLines = 24;
  const layers = 10;
  const center = 50;

  const renderCobweb = () => {
    const lines = Array.from({ length: radialLines });
    const layerArray = Array.from({ length: layers });

    return (
      <svg 
        className="w-full h-full text-[#FF375F]/20 animate-[spin_180s_linear_infinite]" 
        viewBox="0 0 100 100"
        style={{
          transform: `scale(${1 + Math.abs(mousePos.x * 0.1)}) rotate(${scrollProgress * 15}deg)`,
        }}
      >
        {lines.map((_, i) => {
          const angle = (i * 2 * Math.PI) / radialLines;
          const x2 = center + 60 * Math.cos(angle);
          const y2 = center + 60 * Math.sin(angle);
          return (
            <line
              key={`radial-${i}`}
              x1={center}
              y1={center}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="0.15"
              className="opacity-50"
            />
          );
        })}

        {layerArray.map((_, layerIdx) => {
          const r = (layerIdx + 1) * (50 / (layers + 0.5));
          return lines.map((_, i) => {
            const angle1 = (i * 2 * Math.PI) / radialLines;
            const angle2 = ((i + 1) * 2 * Math.PI) / radialLines;
            const midAngle = (angle1 + angle2) / 2;

            const x1 = center + r * Math.cos(angle1);
            const y1 = center + r * Math.sin(angle1);
            const x2 = center + r * Math.cos(angle2);
            const y2 = center + r * Math.sin(angle2);

            const cpR = r * 0.92;
            const cx = center + cpR * Math.cos(midAngle);
            const cy = center + cpR * Math.sin(midAngle);

            return (
              <path
                key={`layer-${layerIdx}-segment-${i}`}
                d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.15"
                className="opacity-40"
              />
            );
          });
        })}
      </svg>
    );
  };

  // Green Lantern Abstract Power-Ring Energy Formation (pure original geometry, no logo/hand)
  const renderLanternConstruct = () => {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Outer Low-Opacity Concentric CSS Energy Paths */}
        <div
          aria-hidden="true"
          className="absolute w-[94%] h-[94%] rounded-full border border-[#00FF66]/14 gl-spin-slow"
          style={{ boxShadow: 'inset 0 0 70px rgba(0, 143, 76, 0.16)' }}
        />
        <div
          aria-hidden="true"
          className="absolute w-[76%] h-[76%] rounded-full border border-dashed border-[#7CFFB2]/22 gl-spin-reverse"
        />
        <div
          aria-hidden="true"
          className="absolute w-[54%] h-[54%] rounded-full border border-[#00FF66]/26 gl-core-breathe"
          style={{ boxShadow: '0 0 42px rgba(0, 255, 102, 0.12), inset 0 0 28px rgba(0, 255, 102, 0.08)' }}
        />
        <svg
          className="relative w-full h-full text-[#00FF66]"
          viewBox="0 0 500 500"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="glCoreAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7CFFB2" stopOpacity="0.4" />
              <stop offset="22%" stopColor="#00FF66" stopOpacity="0.2" />
              <stop offset="52%" stopColor="#008F4C" stopOpacity="0.12" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Pulsing Emerald Aura */}
          <circle cx="250" cy="250" r="228" fill="url(#glCoreAura)" />

          {/* Outer Precision Ring & Coordinate Ticks */}
          <g className="gl-spin-slow" style={{ transformOrigin: '250px 250px' }}>
            <circle cx="250" cy="250" r="218" stroke="#00FF66" strokeWidth="1" strokeDasharray="4 16" strokeOpacity="0.42" />
            <circle cx="250" cy="250" r="196" stroke="#7CFFB2" strokeWidth="1.2" strokeDasharray="62 34 12 34" strokeOpacity="0.48" />
            {Array.from({ length: 12 }).map((_, i) => {
              const rad = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={`tick-${i}`}
                  x1={250 + 206 * Math.cos(rad)}
                  y1={250 + 206 * Math.sin(rad)}
                  x2={250 + (i % 3 === 0 ? 226 : 216) * Math.cos(rad)}
                  y2={250 + (i % 3 === 0 ? 226 : 216) * Math.sin(rad)}
                  stroke={i % 3 === 0 ? '#7CFFB2' : '#00FF66'}
                  strokeWidth={i % 3 === 0 ? '1.6' : '0.9'}
                  strokeOpacity={i % 3 === 0 ? '0.68' : '0.35'}
                />
              );
            })}
          </g>

          {/* Counter-Rotating Segmented Geometric Energy Arcs */}
          <g className="gl-spin-reverse" style={{ transformOrigin: '250px 250px' }}>
            <circle cx="250" cy="250" r="158" stroke="#00FF66" strokeWidth="2.2" strokeDasharray="88 46 30 46" strokeOpacity="0.58" />
            <circle cx="250" cy="250" r="132" stroke="#7CFFB2" strokeWidth="1" strokeDasharray="18 14" strokeOpacity="0.42" />
            <circle cx="250" cy="250" r="106" stroke="#008F4C" strokeWidth="3.5" strokeDasharray="54 28" strokeOpacity="0.52" />
          </g>

          {/* Inner Geometric Arc Segments */}
          <g className="gl-orbit-mid" style={{ transformOrigin: '250px 250px' }}>
            <path d="M 250 166 A 84 84 0 0 1 323 208" stroke="#7CFFB2" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.82" />
            <path d="M 323 292 A 84 84 0 0 1 250 334" stroke="#00FF66" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.72" />
            <path d="M 177 292 A 84 84 0 0 1 177 208" stroke="#7CFFB2" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.82" />
          </g>

          {/* Orbiting Particles Along Circular Energy Paths */}
          <g className="gl-orbit-fast" style={{ transformOrigin: '250px 250px' }}>
            <circle cx="250" cy="54" r="3.6" fill="#7CFFB2" />
            <circle cx="446" cy="250" r="2.8" fill="#00FF66" />
            <circle cx="250" cy="446" r="3.2" fill="#7CFFB2" />
            <circle cx="54" cy="250" r="2.4" fill="#00FF66" />
          </g>
          <g className="gl-orbit-mid" style={{ transformOrigin: '250px 250px' }}>
            <circle cx="362" cy="138" r="2.8" fill="#7CFFB2" />
            <circle cx="138" cy="362" r="2.8" fill="#00FF66" />
          </g>

          {/* Subtle Axis Guides */}
          <line x1="250" y1="22" x2="250" y2="478" stroke="#00FF66" strokeWidth="0.6" strokeDasharray="3 10" strokeOpacity="0.22" />
          <line x1="22" y1="250" x2="478" y2="250" stroke="#00FF66" strokeWidth="0.6" strokeDasharray="3 10" strokeOpacity="0.22" />

          {/* Illuminated Central Energy Point */}
          <circle cx="250" cy="250" r="56" stroke="#00FF66" strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="250" cy="250" r="34" stroke="#7CFFB2" strokeWidth="2.4" strokeOpacity="0.72" />
          <g className="gl-core-breathe" style={{ transformOrigin: '250px 250px' }}>
            <circle cx="250" cy="250" r="18" fill="#00FF66" fillOpacity="0.34" />
            <circle cx="250" cy="250" r="9.5" fill="#7CFFB2" />
            <circle cx="250" cy="250" r="4" fill="#F5FFF8" />
          </g>
        </svg>
      </div>
    );
  };

  // Black Panther / Wakanda Original Geometric Vibranium Core (no mask/character/logo)
  const renderPantherConstruct = () => {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Layered Symmetrical Diamond & Hex Frames */}
        <div
          aria-hidden="true"
          className="absolute w-[84%] h-[84%] rotate-45 border border-[#7B2CFF]/24 bp-kinetic-breathe"
          style={{ boxShadow: 'inset 0 0 64px rgba(76, 29, 149, 0.24)' }}
        />
        <div
          aria-hidden="true"
          className="absolute w-[62%] h-[62%] rotate-45 border border-[#00E5FF]/22"
        />
        <svg
          className="relative w-full h-full"
          viewBox="0 0 500 500"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="vibraniumCoreAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7B2CFF" stopOpacity="0.38" />
              <stop offset="32%" stopColor="#4C1D95" stopOpacity="0.24" />
              <stop offset="66%" stopColor="#00E5FF" stopOpacity="0.08" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bpHexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7B2CFF" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#A9B3C1" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.78" />
            </linearGradient>
          </defs>

          {/* Layered Vibranium Core Aura */}
          <circle cx="250" cy="250" r="230" fill="url(#vibraniumCoreAura)" />

          {/* Outer Rotating Hexagonal Structure */}
          <g className="gl-spin-slow" style={{ transformOrigin: '250px 250px' }}>
            <polygon
              points="250,32 439,141 439,359 250,468 61,359 61,141"
              stroke="url(#bpHexGrad)"
              strokeWidth="1.4"
              strokeOpacity="0.6"
            />
            <polygon
              points="250,58 416,154 416,346 250,442 84,346 84,154"
              stroke="#7B2CFF"
              strokeWidth="0.9"
              strokeDasharray="16 12"
              strokeOpacity="0.45"
            />
            {/* Animated Cyan Energy Segment Traveling Around Outer Hex */}
            <polygon
              points="250,32 439,141 439,359 250,468 61,359 61,141"
              stroke="#00E5FF"
              strokeWidth="2.2"
              pathLength={160}
              className="bp-dash-travel"
            />
          </g>

          {/* Symmetrical Angular Node Connections */}
          <g strokeLinecap="square">
            <line x1="250" y1="32" x2="250" y2="178" stroke="#7B2CFF" strokeWidth="1" strokeOpacity="0.45" />
            <line x1="250" y1="322" x2="250" y2="468" stroke="#7B2CFF" strokeWidth="1" strokeOpacity="0.45" />
            <line x1="61" y1="141" x2="188" y2="214" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.38" />
            <line x1="439" y1="141" x2="312" y2="214" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.38" />
            <line x1="61" y1="359" x2="188" y2="286" stroke="#A9B3C1" strokeWidth="0.9" strokeOpacity="0.32" />
            <line x1="439" y1="359" x2="312" y2="286" stroke="#A9B3C1" strokeWidth="0.9" strokeOpacity="0.32" />
          </g>

          {/* Counter-Rotating Inner Geometric Hex & Cyan Traveling Path */}
          <g className="gl-spin-reverse" style={{ transformOrigin: '250px 250px' }}>
            <polygon
              points="250,104 376,177 376,323 250,396 124,323 124,177"
              stroke="#7B2CFF"
              strokeWidth="1.5"
              strokeOpacity="0.72"
            />
            <polygon
              points="250,104 376,177 376,323 250,396 124,323 124,177"
              stroke="#00E5FF"
              strokeWidth="2"
              pathLength={160}
              className="bp-dash-travel-slow"
            />
            <polygon
              points="250,128 372,250 250,372 128,250"
              stroke="#A9B3C1"
              strokeWidth="0.9"
              strokeOpacity="0.38"
            />
          </g>

          {/* Central Layered Vibranium Hex Core */}
          <g>
            <polygon
              points="250,168 321,209 321,291 250,332 179,291 179,209"
              fill="#4C1D95"
              fillOpacity="0.22"
              stroke="#00E5FF"
              strokeWidth="1.5"
              strokeOpacity="0.72"
            />
            <polygon
              points="250,196 297,223 297,277 250,304 203,277 203,223"
              fill="#7B2CFF"
              fillOpacity="0.28"
              stroke="#A9B3C1"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            <g className="bp-kinetic-breathe" style={{ transformOrigin: '250px 250px' }}>
              <polygon
                points="250,224 273,237 273,263 250,276 227,263 227,237"
                fill="#7B2CFF"
              />
              <circle cx="250" cy="250" r="7" fill="#00E5FF" />
              <circle cx="250" cy="250" r="3" fill="#F5F5F5" />
            </g>
          </g>
        </svg>
      </div>
    );
  };

  const scrollToSection = (selector: string) => {
    if (scroll) {
      try {
        scroll.scrollTo(selector);
        return;
      } catch (e) {}
    }
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCtaClick = () => {
    scrollToSection('#experience');
  };

  if (isGotham) {
    return (
      <section
        ref={sectionRef}
        className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-16 pt-24 pb-16 overflow-hidden bg-[#050507] transition-colors duration-400"
      >
        {/* Crimson Movie-Poster Backdrop & Atmospheric Fog */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(650px circle at 76% 48%, rgba(229, 9, 34, 0.34) 0%, rgba(118, 0, 15, 0.28) 38%, rgba(5, 5, 7, 0.92) 76%),
              radial-gradient(500px circle at 18% 35%, rgba(118, 0, 15, 0.14) 0%, transparent 70%)
            `,
          }}
        ></div>

        {/* Distressed Scratches Overlay */}
        <div className="absolute inset-0 gotham-scratches opacity-80 pointer-events-none"></div>

        {/* Localized Hero Animated Rain Streaks */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          {heroRainStreaks.map((streak) => (
            <div
              key={streak.id}
              className="crimson-rain-streak absolute top-0 w-[1px]"
              style={{
                left: `${streak.left}%`,
                height: `${streak.height}px`,
                opacity: streak.opacity,
                animationDuration: `${streak.duration}s`,
                animationDelay: `-${streak.delay}s`,
                background: streak.crimson
                  ? 'linear-gradient(to bottom, transparent, #E50922 60%, #FF5267)'
                  : 'linear-gradient(to bottom, transparent, rgba(245, 241, 242, 0.45), transparent)',
              }}
            />
          ))}
        </div>

        {/* Subtle Dark Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_35%,_#050507_100%)] pointer-events-none z-10"></div>

        {/* Single-Column Poster Composition */}
        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <div className="max-w-4xl flex flex-col items-start">
            {/* Classification Eyebrow */}
            <div className="mb-3 space-y-1.5">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#100D12]/90 border border-[#38202A] rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50922] animate-pulse"></span>
                <span className="font-mono text-[11px] sm:text-xs text-[#E50922] uppercase tracking-[0.22em] font-semibold">
                  GOTHAM CITY SURVEILLANCE // DEVELOPER PROFILE
                </span>
              </div>
              <p className="font-mono text-[11px] text-[#716970] uppercase tracking-[0.2em] pl-0.5">
                WAYNE ENTERPRISES // SOFTWARE ENGINEERING DIVISION
              </p>
            </div>

            {/* Name */}
            <h1 className="font-gotham-display text-6xl sm:text-7xl md:text-8xl xl:text-[6.5rem] font-extrabold uppercase tracking-tight leading-[0.9] text-[#F5F1F2] crimson-text-glow [text-wrap:balance] mt-2">
              <span className="block">Akash</span>
              <span className="block text-[#F5F1F2]">
                Pratap <span className="text-[#E50922]">Singh</span>
              </span>
            </h1>

            {/* Supporting Tagline & Intro */}
            <p className="mt-5 font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#FF5267]">
              Every system has a weakness. I build stronger ones..
            </p>
            <p className="mt-3 font-gotham-body text-xl sm:text-2xl md:text-[1.65rem] font-semibold text-[#F5F1F2]/90 leading-snug max-w-2xl">
              Engineering High-Performance Backend Systems &amp; Intelligent Applications.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToSection('#experience')}
                className="group px-7 py-3.5 bg-[#E50922] hover:bg-[#FF1738] text-[#F5F1F2] font-gotham-display font-bold text-lg tracking-[0.14em] uppercase rounded-sm border border-[#FF5267]/50 shadow-[0_0_24px_rgba(229,9,34,0.4)] hover:shadow-[0_0_32px_rgba(255,23,56,0.65)] transition-all duration-300 cursor-pointer whitespace-nowrap flex items-center gap-2.5"
              >
                <span>ENTER THE BATCAVE</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button
                onClick={() => scrollToSection('#projects')}
                className="px-7 py-3.5 bg-[#100D12]/90 hover:bg-[#171116] text-[#F5F1F2] hover:text-[#FF5267] font-gotham-display font-bold text-lg tracking-[0.14em] uppercase rounded-sm border border-[#38202A] hover:border-[#E50922] transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                VIEW MY PROJECTS
              </button>
            </div>

            {/* Atmospheric Quote */}
            <blockquote className="mt-8 pl-4 border-l-2 border-[#E50922]/70 font-gotham-body text-sm sm:text-base italic text-[#A7A0A4] max-w-xl">
              &ldquo;Sometimes the darkness is where the strongest code is written.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      ref={sectionRef}
      className={`relative min-h-screen flex flex-col justify-center items-start px-6 md:px-20 pt-24 pb-16 overflow-hidden transition-colors duration-400 ${
        isPanther ? 'bp-wakanda-lattice bp-section-primary' : isLantern ? 'gl-section-primary' : 'honeycomb'
      }`}
    >
      {/* Green Lantern subtle horizontal energy waves & rising particles */}
      {isLantern && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
          <div
            className="gl-wave-band absolute top-[28%] -left-[10%] w-[120%] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(0, 255, 102, 0.28), rgba(124, 255, 178, 0.4), transparent)' }}
          />
          <div
            className="gl-wave-band absolute top-[62%] -left-[10%] w-[120%] h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(0, 143, 76, 0.35), rgba(0, 255, 102, 0.26), transparent)',
              animationDelay: '-6s',
            }}
          />
          <div
            className="gl-wave-band absolute top-[80%] -left-[10%] w-[120%] h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(124, 255, 178, 0.22), transparent)',
              animationDelay: '-10s',
            }}
          />
          {lanternParticles.map((p) => (
            <span
              key={p.id}
              className="gl-particle absolute rounded-full"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.bright ? '#7CFFB2' : '#00FF66',
                boxShadow: p.bright ? '0 0 8px #7CFFB2' : '0 0 6px #00FF66',
                animationDuration: `${p.duration}s`,
                animationDelay: `-${p.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Black Panther subtle symmetrical angular frame lines */}
      {isPanther && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(rgba(123, 44, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(123, 44, 255, 0.08) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />
          <div
            className="absolute top-20 right-6 md:right-16 w-28 h-28 border-t border-r border-[#7B2CFF]/45"
            style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
          />
          <div
            className="absolute bottom-8 left-6 md:left-16 w-24 h-24 border-b border-l border-[#00E5FF]/35"
            style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
          />
          <div
            className="absolute top-[22%] left-0 right-0 h-px opacity-30"
            style={{ background: 'linear-gradient(90deg, rgba(123,44,255,0.4), transparent 35%, transparent 65%, rgba(0,229,255,0.35))' }}
          />
        </div>
      )}

      {/* Background Visual Pattern (Spidey Cobweb vs Green Lantern Ring vs Wakanda Vibranium Construct) */}
      <div 
        className={`absolute top-1/2 z-0 pointer-events-none transition-transform duration-300 ease-out ${
          isPanther || isLantern
            ? 'left-1/2 lg:left-[68%] -translate-x-1/2 -translate-y-1/2 w-[95vw] h-[95vw] max-w-[760px] max-h-[760px]'
            : 'left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] h-[110vw] max-w-[1000px] max-h-[1000px]'
        }`}
        style={{
          transform: `translate(calc(-50% + ${mousePos.x * (isPanther ? 22 : isLantern ? 20 : 40)}px), calc(-50% + ${mousePos.y * (isPanther ? 22 : isLantern ? 20 : 40)}px))`,
          opacity: isPanther ? 0.8 : isLantern ? 0.8 : 0.6,
        }}
      >
        <div className="w-full h-full">
          {isPanther ? renderPantherConstruct() : isLantern ? renderLanternConstruct() : (
            <div className="w-full h-full animate-float-slow">
              {renderCobweb()}
            </div>
          )}
        </div>
      </div>

      {/* Atmospheric Ambient Glow Overlay */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          isPanther
            ? 'bg-[radial-gradient(circle_at_70%_48%,_rgba(123,44,255,0.2)_0%,_rgba(76,29,149,0.14)_34%,_rgba(0,229,255,0.06)_62%,_transparent_80%)]'
            : isLantern
            ? 'bg-[radial-gradient(circle_at_68%_48%,_rgba(0,255,102,0.14)_0%,_rgba(0,143,76,0.1)_38%,_transparent_74%)]'
            : 'bg-[radial-gradient(circle_at_50%_50%,_rgba(255,55,95,0.08)_0%,_transparent_70%)]'
        }`}
        style={{ opacity: 0.72 + Math.abs(mousePos.x) * 0.28 }}
      ></div>

      {/* Legibility scrim on mobile/tablet where construct centers behind text */}
      {(isPanther || isLantern) && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none z-[2] ${
            isPanther
              ? 'bg-[linear-gradient(90deg,_rgba(8,9,13,0.88)_0%,_rgba(8,9,13,0.62)_52%,_rgba(8,9,13,0.18)_100%)]'
              : 'bg-[linear-gradient(90deg,_rgba(5,13,10,0.88)_0%,_rgba(5,13,10,0.62)_52%,_rgba(5,13,10,0.16)_100%)]'
          }`}
        />
      )}

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl">
        {isPanther ? (
          /* ================= BLACK PANTHER HERO ================= */
          <div>
            {/* Requested Online Status Indicator */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2.5 border-b border-[#7B2CFF]/45 pb-1.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="bp-beacon-ring absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E5FF]"></span>
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-[#A9B3C1] tracking-[0.22em] uppercase">
                  Wakanda Technology Network: <span className="text-[#00E5FF] font-semibold">Online</span>
                </span>
              </div>
            </div>

            {/* Akash Pratap Singh — White & Metallic Silver with Purple Highlights */}
            <div className="my-2">
              <h1 className="font-orbitron text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] font-black uppercase tracking-tight leading-[0.95] [text-wrap:balance]">
                <span className="block text-[#F5F5F5]">Akash</span>
                <span className="block mt-2 text-[#A9B3C1]">
                  Pratap{' '}
                  <span className="text-[#9A5CFF] drop-shadow-[0_0_24px_rgba(123,44,255,0.45)]">
                    Singh
                  </span>
                </span>
              </h1>
            </div>

            {/* Wakandan Headline */}
            <p className="mt-6 font-rajdhani text-2xl md:text-3xl font-semibold text-[#F5F5F5] leading-snug max-w-2xl">
              Forging{' '}
              <span className="text-[#C09CFF] border-b border-[#7B2CFF] pb-0.5 font-bold">
                Vibranium Nanotech
              </span>{' '}
              into Scalable Microservices &amp; Resilient AI
            </p>

            {/* Supporting Quote */}
            <p className="mt-4 text-base sm:text-lg font-rajdhani text-[#A7A5B5] tracking-wide max-w-xl">
              &ldquo;In times of crisis, the wise build bridges.&rdquo;
            </p>

            {/* Action Controls */}
            <div className="mt-9 flex flex-wrap gap-4 items-center">
              <button 
                onClick={handleCtaClick}
                className="bp-cta-energy group relative px-8 py-3.5 bg-[#7B2CFF] hover:bg-[#8B47FF] text-[#F5F5F5] font-orbitron font-bold text-sm sm:text-base tracking-wider uppercase border border-[#00E5FF]/55 shadow-[0_0_24px_rgba(123,44,255,0.42)] hover:shadow-[0_0_32px_rgba(0,229,255,0.48)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer flex items-center gap-3 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D]"
                style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
              >
                <span>Deploy Kinetic Systems</span>
                <span className="group-hover:translate-x-1 transition-transform text-[#00E5FF]" aria-hidden="true">→</span>
              </button>

              <button
                onClick={() => scrollToSection('#projects')}
                className="px-6 py-3.5 bg-[#11101B]/85 hover:bg-[#171525] text-[#A9B3C1] hover:text-[#00E5FF] font-orbitron font-semibold text-xs sm:text-sm tracking-wider uppercase border border-[#7B2CFF]/40 hover:border-[#00E5FF]/65 transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
              >
                View Research Archives
              </button>
            </div>
          </div>
        ) : isLantern ? (
          /* ================= GREEN LANTERN HERO ================= */
          <div>
            {/* Requested Online Status Indicator */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2.5 border-b border-[#00FF66]/40 pb-1.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="gl-beacon-ring absolute inline-flex h-full w-full rounded-full bg-[#00FF66] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF66]"></span>
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-[#A5B8AC] tracking-[0.22em] uppercase">
                  Green Lantern Protocol: <span className="text-[#00FF66] font-semibold">Online</span>
                </span>
              </div>
            </div>

            {/* Akash Pratap Singh — White First Name, Emerald Emphasized Words */}
            <div className="my-2">
              <h1 className="font-orbitron text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] font-black uppercase tracking-tight leading-[0.95] [text-wrap:balance]">
                <span className="block text-[#F5FFF8]">Akash</span>
                <span className="block mt-2 text-[#00FF66] emerald-text-glow">
                  Pratap Singh
                </span>
              </h1>
            </div>

            {/* Cosmic Headline */}
            <p className="mt-6 font-rajdhani text-2xl md:text-3xl font-semibold text-[#F5FFF8] leading-snug max-w-2xl">
              Channeling{' '}
              <span className="text-[#00FF66] border-b border-[#00FF66] pb-0.5 font-bold">
                Willpower
              </span>{' '}
              into Scalable Microservices &amp; AI Constructs
            </p>

            {/* Supporting Oath */}
            <p className="mt-4 text-base sm:text-lg font-rajdhani text-[#A5B8AC] tracking-wide max-w-xl">
              &ldquo;In brightest day, in blackest night — no evil shall escape my sight.&rdquo;
            </p>

            {/* Action Controls */}
            <div className="mt-9 flex flex-wrap gap-4 items-center">
              <button 
                onClick={handleCtaClick}
                className="gl-cta-energy group relative px-8 py-3.5 bg-[#00FF66] hover:bg-[#7CFFB2] text-[#050D0A] font-orbitron font-bold text-sm sm:text-base tracking-wider uppercase shadow-[0_0_24px_rgba(0,255,102,0.34)] hover:shadow-[0_0_32px_rgba(124,255,178,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer flex items-center gap-3 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CFFB2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050D0A]"
                style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
              >
                <span>Activate Ring Construct</span>
                <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
              </button>

              <button
                onClick={() => scrollToSection('#projects')}
                className="px-6 py-3.5 bg-[#0A1912]/85 hover:bg-[#0E241A] text-[#A5B8AC] hover:text-[#00FF66] font-orbitron font-semibold text-xs sm:text-sm tracking-wider uppercase border border-[#00FF66]/30 hover:border-[#00FF66]/70 transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CFFB2]"
                style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
              >
                View Construct Archives
              </button>
            </div>
          </div>
        ) : (
          /* ================= SPIDER-MAN HERO ================= */
          <div>
            {/* Top Comic Badges: Spidey Sense & Marvel Group */}
            <div className="flex flex-wrap items-center gap-3 mb-3">
              {/* Animated Spidey Sense Radar Warning */}
              <div className="inline-flex items-center gap-2 bg-[#FFDE00] border-2 border-black px-3.5 py-1 -rotate-1 font-comic text-black text-sm uppercase tracking-wider shadow-[3px_3px_0px_0px_#FF375F] animate-spidey-sense">
                <span className="text-[#FF375F] font-bold">~ ~ ⚡</span>
                <span>Spidey-Sense Tingling</span>
                <span className="text-[#FF375F] font-bold">⚡ ~ ~</span>
              </div>

              {/* Comic Issue Tag */}
              <div className="hidden sm:inline-flex items-center gap-1.5 bg-[#151735] border-2 border-black px-3 py-1 rotate-1 font-comic text-xs uppercase text-[#F5F5F5] tracking-widest shadow-[3px_3px_0px_0px_#2A7FFF]">
                <span className="text-[#FF375F]">MARVEL COMICS</span>
                <span className="text-[#FFDE00]">·</span>
                <span>VOL 1 #001 · EARTH-616</span>
              </div>
            </div>

            <h2 className="font-marker text-[#FF375F] text-2xl mb-2 ml-1">Friendly neighbourhood developer</h2>
            
            <div className="space-y-[-1rem]">
              <h1 
                className="glitch font-comic text-7xl md:text-9xl leading-tight tracking-tighter text-[#F5F5F5] uppercase drop-shadow-[8px_8px_0px_#2A7FFF] cursor-default"
                data-text="Akash"
                style={{ '--glitch-intensity': '1.8', '--glitch-duration': '1.5s' } as React.CSSProperties}
              >
                Akash
              </h1>
              <h1 
                className="glitch font-comic text-7xl md:text-9xl leading-tight tracking-tighter text-[#F5F5F5] uppercase transform translate-x-4 drop-shadow-[8px_8px_0px_#FF375F] cursor-default"
                data-text="Pratap Singh"
                style={{ '--glitch-intensity': '1.2', '--glitch-duration': '2.5s' } as React.CSSProperties}
              >
                Pratap Singh
              </h1>
            </div>

            <p className="mt-8 font-comic text-2xl md:text-4xl text-[#FFDE00] flex flex-wrap gap-x-4 items-center">
              Weaving 
              <span className="bg-[#2A7FFF] text-[#0A0B1E] px-3 py-1 -rotate-2 transform">Backend Webs</span> 
              & 
              <span 
                className="glitch border-b-4 border-[#FF375F] glitch-active" 
                data-text="Async"
                style={{ '--glitch-intensity': '0.6', '--glitch-duration': '4s' } as React.CSSProperties}
              >
                Async
              </span> 
              Microservices
            </p>

            {/* Web Fluid Pressure Meter & Daily Bugle Stamp */}
            <div className="mt-6 p-3 bg-white/5 border-2 border-black max-w-xl shadow-[4px_4px_0px_0px_#2A7FFF] backdrop-blur-sm">
              <div className="flex items-center justify-between font-comic text-sm uppercase tracking-wider text-[#FFDE00] mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="text-[#FF375F]">🕸</span>
                  <span>Web-Shooter Fluid Pressure</span>
                </span>
                <span className="text-white font-sans text-xs font-bold">98% FULL (CARTRIDGE #1)</span>
              </div>
              <div className="w-full bg-black/60 h-2.5 border border-white/20 p-0.5 flex gap-1">
                <div className="h-full w-[24%] bg-[#FF375F]"></div>
                <div className="h-full w-[24%] bg-[#FF375F]"></div>
                <div className="h-full w-[24%] bg-[#2A7FFF]"></div>
                <div className="h-full w-[24%] bg-[#FFDE00] animate-pulse"></div>
              </div>
              <div className="flex justify-between items-center text-[10px] font-sans text-[#F5F5F5]/60 uppercase tracking-widest mt-1.5">
                <span>DAILY BUGLE PRESS // QUEENS, NY</span>
                <span className="text-[#FFDE00] font-comic text-xs">READY FOR ACTION</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
              <button 
                onClick={handleCtaClick}
                className="thwip-active bg-[#FF375F] border-4 border-black font-comic text-2xl text-black px-8 py-3 rounded-none shadow-[6px_6px_0px_0px_rgba(255,222,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all outline-none cursor-pointer flex items-center gap-2"
              >
                <span>View My Web</span>
                <span className="text-xl">🕸</span>
              </button>
              <div className="flex items-center text-xl font-marker text-[#2A7FFF]/80 italic">
                "With great code comes great responsibility."
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
