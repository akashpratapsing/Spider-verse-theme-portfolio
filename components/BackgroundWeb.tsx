import React, { useEffect, useState, useMemo } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import { useTheme } from '../context/ThemeContext';

interface BackgroundWebProps {
  scroll?: LocomotiveScroll | null;
}

const BackgroundWeb: React.FC<BackgroundWebProps> = ({ scroll }) => {
  const { theme } = useTheme();
  const isLantern = theme === 'green-lantern';
  const isPanther = theme === 'black-panther';
  const isGotham = theme === 'batman-crimson';

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const [enablePointerGlow, setEnablePointerGlow] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setEnablePointerGlow(finePointer && !reducedMotion);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!enablePointerGlow) return;
      setCursorPos({ x: e.clientX, y: e.clientY });
      setOffset({
        x: (e.clientX / window.innerWidth - 0.5) * 32,
        y: (e.clientY / window.innerHeight - 0.5) * 32,
      });
    };

    const handleWindowScroll = () => {
      setScrollY(window.scrollY);
    };

    // Spider-Man random glitch effect
    const glitchInterval = setInterval(() => {
      if (!isLantern && !isPanther && !isGotham && Math.random() > 0.97) {
        setGlitch(true);
        setTimeout(() => setGlitch(false), 150);
      }
    }, 2000);

    window.addEventListener('mousemove', handleMouseMove);
    
    if (scroll && typeof (scroll as any).on === 'function') {
      try {
        (scroll as any).on('scroll', (args: any) => {
          setScrollY(args?.scroll?.y ?? window.scrollY);
        });
      } catch (e) {
        window.addEventListener('scroll', handleWindowScroll);
      }
    } else {
      window.addEventListener('scroll', handleWindowScroll);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleWindowScroll);
      clearInterval(glitchInterval);
    };
  }, [scroll, isLantern, isPanther, isGotham, enablePointerGlow]);

  // Spider-Man Multiverse Shards
  const spiderShards = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      width: Math.random() * 300 + 100,
      height: Math.random() * 200 + 50,
      top: Math.random() * 100,
      left: Math.random() * 100,
      rotate: Math.random() * 360,
      speed: Math.random() * 0.1 + 0.05,
      color: i % 3 === 0 ? 'rgba(255, 55, 95, 0.05)' : i % 3 === 1 ? 'rgba(42, 127, 255, 0.05)' : 'rgba(255, 222, 0, 0.03)',
      clipPath: `polygon(${Math.random()*20}% ${Math.random()*20}%, ${80+Math.random()*20}% ${Math.random()*20}%, ${80+Math.random()*20}% ${80+Math.random()*20}%, ${Math.random()*20}% ${80+Math.random()*20}%)`
    }));
  }, []);

  // Green Lantern Cosmic Concentric Orbital Rings (distinct from angular BP)
  const lanternOrbits = useMemo(() => {
    return [
      { size: 460, top: 14, left: 68, dashed: true, opacity: 0.14 },
      { size: 700, top: 48, left: 16, dashed: false, opacity: 0.08 },
      { size: 920, top: 72, left: 78, dashed: true, opacity: 0.09 },
    ];
  }, []);

  // Deterministic Distant Cosmic Stars for Green Lantern
  const cosmicStars = useMemo(() => {
    return Array.from({ length: 34 }).map((_, i) => ({
      id: i,
      top: (i * 17.3 + 5) % 98,
      left: (i * 29.7 + 7) % 98,
      size: i % 5 === 0 ? 2.5 : i % 3 === 0 ? 1.8 : 1.2,
      color: i % 4 === 0 ? '#7CFFB2' : i % 2 === 0 ? '#00FF66' : '#F5FFF8',
      opacity: i % 5 === 0 ? 0.55 : 0.25 + (i % 3) * 0.08,
    }));
  }, []);

  // Black Panther / Wakanda Vibranium Shards & Kimoyo Beads
  const pantherShards = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      width: Math.random() * 220 + 70,
      height: Math.random() * 220 + 70,
      top: Math.random() * 100,
      left: Math.random() * 100,
      rotate: Math.random() * 360,
      speed: Math.random() * 0.08 + 0.03,
      color: i % 3 === 0 ? 'rgba(123, 44, 255, 0.08)' : i % 3 === 1 ? 'rgba(0, 229, 255, 0.06)' : 'rgba(169, 179, 193, 0.04)',
      clipPath: i % 3 === 0
        ? 'polygon(50% 0%, 100% 100%, 0% 100%)' // Triangle / Claw tooth
        : i % 3 === 1
        ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' // Diamond / Vibranium lattice
        : 'polygon(50% 0%, 100% 75%, 50% 100%, 0% 75%)' // Chevron shield
    }));
  }, []);

  // Crimson Gotham Global Rain Streaks (lightweight ambient layer)
  const crimsonAmbientRain = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: ((i * 5.7 + 2) % 98),
      height: 36 + (i % 5) * 14,
      duration: 2.8 + (i % 4) * 0.75,
      delay: (i * 0.42) % 3.2,
      isCrimsonHighlight: i % 3 === 0,
      opacity: i % 3 === 0 ? 0.28 : 0.14,
    }));
  }, []);

  if (isGotham) {
    /* ================= CRIMSON BATMAN / GOTHAM MODE BACKGROUND ================= */
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050507] transition-colors duration-400">
        {/* 1. LAYER: Deep Crimson Atmospheric Glow Sources */}
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background: `
              radial-gradient(950px circle at 76% ${24 + scrollY * 0.015}%, rgba(229, 9, 34, 0.14), transparent 65%),
              radial-gradient(1100px circle at 25% ${55 + scrollY * 0.01}%, rgba(118, 0, 15, 0.18), transparent 70%),
              radial-gradient(800px circle at 80% 85%, rgba(163, 21, 42, 0.1), transparent 65%)
            `,
          }}
        ></div>

        {/* 2. LAYER: Subtle Distressed Film Scratches */}
        <div className="absolute inset-0 gotham-scratches opacity-70"></div>

        {/* 3. LAYER: Slow Drifting Crimson Atmospheric Fog */}
        <div className="absolute inset-0 overflow-hidden opacity-45">
          <div
            className="absolute -bottom-16 left-[-15%] w-[130%] h-80 animate-crimson-fog"
            style={{
              background: 'radial-gradient(ellipse at 55% 75%, rgba(118, 0, 15, 0.32), rgba(229, 9, 34, 0.08) 45%, transparent 72%)',
              filter: 'blur(36px)',
            }}
          ></div>
        </div>

        {/* 4. LAYER: Subtle Global Diagonal Rain Streaks */}
        <div className="absolute inset-0 overflow-hidden">
          {crimsonAmbientRain.map((streak) => (
            <div
              key={streak.id}
              className="crimson-rain-streak absolute top-0 w-[1px]"
              style={{
                left: `${streak.left}%`,
                height: `${streak.height}px`,
                opacity: streak.opacity,
                animationDuration: `${streak.duration}s`,
                animationDelay: `-${streak.delay}s`,
                background: streak.isCrimsonHighlight
                  ? 'linear-gradient(to bottom, transparent, rgba(229, 9, 34, 0.75), rgba(255, 82, 103, 0.35))'
                  : 'linear-gradient(to bottom, transparent, rgba(245, 241, 242, 0.35), transparent)',
              }}
            />
          ))}
        </div>

        {/* 5. LAYER: Interactive Subtle Crimson Illumination at Cursor */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: `
              radial-gradient(650px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(229, 9, 34, 0.07), transparent 72%),
              radial-gradient(300px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(255, 23, 56, 0.05), transparent 60%)
            `,
            mixBlendMode: 'plus-lighter',
          }}
        ></div>

        {/* 6. LAYER: Deep Vignette Framing */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_18%,_rgba(5,5,7,0.92)_100%)]"></div>
      </div>
    );
  }

  if (isPanther) {
    /* ================= BLACK PANTHER / WAKANDA VIBRANIUM BACKGROUND ================= */
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#08090D] transition-colors duration-400">
        {/* 1. LAYER: Vibranium Layered Purple & Cyan Aurora */}
        <div 
          className="absolute inset-0 opacity-70"
          style={{
            background: `
              radial-gradient(1000px circle at 52% ${24 + (scrollY * 0.015)}%, rgba(123, 44, 255, 0.16), rgba(76, 29, 149, 0.12) 42%, transparent 72%),
              radial-gradient(720px circle at 82% ${62 + (scrollY * 0.01)}%, rgba(0, 229, 255, 0.08), transparent 62%),
              radial-gradient(640px circle at 18% 78%, rgba(76, 29, 149, 0.14), transparent 65%)
            `,
          }}
        ></div>

        {/* 2. LAYER: Wakandan Geometric Diamond/Chevron Lattice */}
        <div 
          className="absolute inset-0 opacity-45 bp-wakanda-lattice"
          style={{
            transform: `translate(${offset.x * 0.1}px, ${offset.y * 0.1}px)`,
          }}
        ></div>

        {/* 3. LAYER: Subtle Floating Vibranium Shards */}
        {pantherShards.map((shard) => (
          <div
            key={shard.id}
            className="absolute transition-transform duration-300"
            style={{
              width: `${shard.width}px`,
              height: `${shard.height}px`,
              top: `${shard.top}%`,
              left: `${shard.left}%`,
              backgroundColor: shard.color,
              clipPath: shard.clipPath,
              transform: `translate(${offset.x * shard.speed}px, ${offset.y * shard.speed + (scrollY * shard.speed * -0.35)}px) rotate(${shard.rotate + (scrollY * 0.012)}deg)`,
              border: '1px solid rgba(123, 44, 255, 0.16)',
            }}
          />
        ))}

        {/* 4. LAYER: Restrained Kinetic Quanta Particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bp-kinetic-breathe"
              style={{
                width: `${(i % 2) + 2}px`,
                height: `${(i % 2) + 2}px`,
                top: `${(i * 19) % 100}%`,
                left: `${(i * 31) % 100}%`,
                backgroundColor: i % 3 === 0 ? '#00E5FF' : i % 2 === 0 ? '#7B2CFF' : '#A9B3C1',
                opacity: 0.35 + (i % 4) * 0.08,
                animationDelay: `${(i * 0.35) % 4}s`,
              }}
            />
          ))}
        </div>

        {/* 5. LAYER: Interactive Kinetic Pulse Glow at Cursor (fine pointers only) */}
        {enablePointerGlow && (
          <div 
            className="absolute inset-0 z-10"
            style={{
              background: `
                radial-gradient(620px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(123, 44, 255, 0.09), transparent 72%),
                radial-gradient(280px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(0, 229, 255, 0.07), transparent 60%)
              `,
              mixBlendMode: 'plus-lighter'
            }}
          ></div>
        )}

        {/* 6. LAYER: Deep Vignette Framing */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_24%,_rgba(8,9,13,0.92)_100%)]"></div>
      </div>
    );
  }

  if (isLantern) {
    /* ================= GREEN LANTERN COSMIC BACKGROUND ================= */
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050D0A] transition-colors duration-400">
        {/* 1. LAYER: Deep Emerald Cosmic Aurora */}
        <div 
          className="absolute inset-0 opacity-80"
          style={{
            background: `
              radial-gradient(1050px circle at 52% ${24 + (scrollY * 0.014)}%, rgba(0, 143, 76, 0.22), transparent 68%),
              radial-gradient(720px circle at 80% 62%, rgba(0, 255, 102, 0.09), transparent 60%),
              radial-gradient(600px circle at 18% 82%, rgba(0, 143, 76, 0.14), transparent 64%)
            `,
          }}
        ></div>

        {/* 2. LAYER: Subtle Circular Energy Paths (distinct from Black Panther angular lattice) */}
        <div className="absolute inset-0 overflow-hidden">
          {lanternOrbits.map((ring, idx) => (
            <div
              key={idx}
              className="absolute rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{
                width: `${ring.size}px`,
                height: `${ring.size}px`,
                top: `${ring.top}%`,
                left: `${ring.left}%`,
                border: `1px ${ring.dashed ? 'dashed' : 'solid'} rgba(0, 255, 102, ${ring.opacity})`,
                transform: `translate(calc(-50% + ${offset.x * 0.08 * (idx + 1)}px), calc(-50% + ${offset.y * 0.08 * (idx + 1)}px))`,
              }}
            />
          ))}
        </div>

        {/* 3. LAYER: Subtle Distant Cosmic Stars & Glowing Points */}
        <div className="absolute inset-0">
          {cosmicStars.map((star) => (
            <span
              key={star.id}
              className="absolute rounded-full"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`,
                top: `${star.top}%`,
                left: `${star.left}%`,
                backgroundColor: star.color,
                opacity: star.opacity,
                boxShadow: star.size > 2 ? `0 0 8px ${star.color}` : 'none',
              }}
            />
          ))}
        </div>

        {/* 4. LAYER: Subtle Drifting Emerald Quanta */}
        <div className="absolute inset-0">
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full gl-core-breathe"
              style={{
                width: `${(i % 2) + 2}px`,
                height: `${(i % 2) + 2}px`,
                top: `${(i * 19 + 8) % 94}%`,
                left: `${(i * 29 + 11) % 94}%`,
                backgroundColor: i % 2 === 0 ? '#00FF66' : '#7CFFB2',
                opacity: 0.25 + (i % 4) * 0.08,
                animationDelay: `${(i * 0.4) % 4}s`,
              }}
            />
          ))}
        </div>

        {/* 5. LAYER: Interactive Emerald Glow at Cursor (fine pointers only) */}
        {enablePointerGlow && (
          <div 
            className="absolute inset-0 z-10"
            style={{
              background: `
                radial-gradient(640px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(0, 255, 102, 0.08), transparent 72%),
                radial-gradient(280px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(124, 255, 178, 0.1), transparent 60%)
              `,
              mixBlendMode: 'plus-lighter'
            }}
          ></div>
        )}

        {/* 6. LAYER: Vignette border */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_22%,_rgba(5,13,10,0.88)_100%)]"></div>
      </div>
    );
  }

  /* ================= SPIDER-MAN COMIC BACKGROUND ================= */
  return (
    <div className={`fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0A0B1E] transition-all duration-75 ${glitch ? 'invert-[0.05] brightness-125' : ''}`}>
      
      {/* 1. LAYER: Chromatic Aberration Web Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          transform: `translate(${offset.x * 0.2}px, ${offset.y * 0.2}px) scale(1.1)`,
        }}
      >
        <svg className="w-full h-full" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="webPattern" x="0" y="0" width="500" height="500" patternUnits="userSpaceOnUse">
               <path d="M0 250 Q125 240 250 250 T500 250 M250 0 Q240 125 250 250 T250 500" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2 4"/>
               <circle cx="250" cy="250" r="100" fill="none" stroke="white" strokeWidth="0.2" opacity="0.5"/>
               <circle cx="250" cy="250" r="200" fill="none" stroke="white" strokeWidth="0.2" opacity="0.3"/>
            </pattern>
          </defs>
          
          {/* Cyan Layer */}
          <rect width="100%" height="100%" fill="url(#webPattern)" className="text-[#00FFFF]" style={{ transform: `translate(2px, 0)` }} />
          {/* Magenta Layer */}
          <rect width="100%" height="100%" fill="url(#webPattern)" className="text-[#FF375F]" style={{ transform: `translate(-2px, 0)` }} />
          {/* Main Layer */}
          <rect width="100%" height="100%" fill="url(#webPattern)" className="text-white opacity-40" />
        </svg>
      </div>

      {/* 2. LAYER: Multiverse Shards (Medium Depth) */}
      {spiderShards.map((shard) => (
        <div
          key={shard.id}
          className="absolute"
          style={{
            width: `${shard.width}px`,
            height: `${shard.height}px`,
            top: `${shard.top}%`,
            left: `${shard.left}%`,
            backgroundColor: shard.color,
            clipPath: shard.clipPath,
            transform: `translate(${offset.x * shard.speed}px, ${offset.y * shard.speed + (scrollY * shard.speed * -0.5)}px) rotate(${shard.rotate + (scrollY * 0.02)}deg)`,
            border: '1px solid rgba(255,255,255,0.05)',
            backdropFilter: 'blur(2px)',
          }}
        />
      ))}

      {/* 3. LAYER: Floating Digital Artifacts (K-Units) */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: `translateY(${Math.sin((scrollY + i * 100) * 0.01) * 20}px)`,
              boxShadow: i % 2 === 0 ? '0 0 8px #FF375F' : '0 0 8px #2A7FFF'
            }}
          />
        ))}
      </div>

      {/* 4. LAYER: Interactive Lighting & Ben-Day Pulse */}
      <div 
        className="absolute inset-0 z-10"
        style={{
          background: `
            radial-gradient(1000px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(42, 127, 255, 0.08), transparent 80%),
            radial-gradient(600px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(255, 55, 95, 0.12), transparent 70%)
          `,
          mixBlendMode: 'plus-lighter'
        }}
      ></div>

      {/* 5. LAYER: Animated Halftone (Ben-Day Dots) */}
      <div 
        className="absolute inset-0 opacity-[0.25] mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(circle, #fff 0.5px, transparent 0.5px)`,
          backgroundSize: `16px 16px`,
          maskImage: `radial-gradient(circle at ${cursorPos.x}px ${cursorPos.y}px, black, transparent 60%)`,
          WebkitMaskImage: `radial-gradient(circle at ${cursorPos.x}px ${cursorPos.y}px, black, transparent 60%)`,
        }}
      ></div>

      {/* 6. LAYER: Screen Edge "Comic Frame" Scratches */}
      <div className="absolute inset-0 border-[20px] border-black opacity-10 pointer-events-none">
        <div className="absolute inset-0 border-t-2 border-white/5 top-0 animate-pulse"></div>
        <div className="absolute inset-0 border-b-2 border-white/5 bottom-0"></div>
      </div>

      {/* 7. Vignette / Depth Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_0%,_rgba(10,11,30,0.9)_100%)]"></div>
    </div>
  );
};

export default BackgroundWeb;
