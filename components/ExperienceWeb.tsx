import React, { useEffect, useRef, useState } from 'react';
import { EXPERIENCE_DATA } from '../constants';
import { useTheme } from '../context/ThemeContext';

const ExperienceWeb: React.FC = () => {
  const { theme } = useTheme();
  const isLantern = theme === 'green-lantern';
  const isPanther = theme === 'black-panther';
  const isGotham = theme === 'batman-crimson';
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleMap, setVisibleMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isLantern && !isPanther) return;
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const all: Record<string, boolean> = {};
      EXPERIENCE_DATA.forEach(exp => { all[exp.id] = true; });
      setVisibleMap(all);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-exp-id');
            if (id) {
              setVisibleMap(prev => (prev[id] ? prev : { ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.25, rootMargin: '0px 0px -8% 0px' }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isLantern, isPanther]);

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section 
      id="experience" 
      className={`py-24 px-6 md:px-12 relative overflow-hidden transition-colors duration-400 ${
        isGotham ? 'bg-[#050507]' : isPanther ? 'bp-section-secondary bp-wakanda-lattice' : isLantern ? 'gl-section-secondary' : 'bg-[#0A0B1E]'
      }`}
    >
      {/* Seamless top section transition hairline */}
      {isPanther && <div aria-hidden="true" className="bp-divider-top absolute top-0 left-0 right-0 h-px"></div>}
      {isLantern && <div aria-hidden="true" className="gl-divider-top absolute top-0 left-0 right-0 h-px"></div>}

      {/* Background radial glow */}
      {isGotham ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_40%,_rgba(229,9,34,0.07)_0%,_rgba(118,0,15,0.04)_45%,_transparent_75%)] pointer-events-none"></div>
      ) : isPanther ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_65%_55%_at_50%_50%,_rgba(123,44,255,0.1)_0%,_rgba(76,29,149,0.06)_38%,_rgba(0,229,255,0.035)_64%,_transparent_80%)] pointer-events-none"></div>
      ) : isLantern ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_65%_55%_at_50%_50%,_rgba(0,255,102,0.07)_0%,_rgba(0,143,76,0.05)_44%,_transparent_78%)] pointer-events-none"></div>
      ) : (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(255,55,95,0.06)_0%,_transparent_75%)] pointer-events-none"></div>
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-20 text-center">
          {isGotham ? (
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#100D12] border border-[#38202A] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50922] animate-pulse"></span>
                <span className="font-mono text-xs text-[#E50922] uppercase tracking-[0.25em]">
                  BATCOMPUTER LOG // ACTIVE ARCHIVE
                </span>
              </div>
              <h3 className="font-gotham-display text-4xl sm:text-5xl md:text-6xl text-[#F5F1F2] uppercase tracking-wide font-extrabold crimson-text-glow">
                GOTHAM OPERATIONS LOG
              </h3>
              <p className="font-gotham-body text-[#A7A0A4] text-lg md:text-xl font-medium mt-2">
                Field Deployments &amp; Engineering Assignments
              </p>
            </div>
          ) : isPanther ? (
            <div>
              <p className="font-mono text-xs text-[#00E5FF] uppercase tracking-[0.28em] mb-3">
                Wakandan Deployment Records
              </p>
              <h3 className="font-orbitron text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] uppercase tracking-wider font-extrabold">
                Mission <span className="text-[#9A5CFF] drop-shadow-[0_0_20px_rgba(123,44,255,0.4)]">Timeline</span>
              </h3>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#7B2CFF] to-[#00E5FF] mx-auto mt-4"></div>
              <p className="font-rajdhani text-[#A7A5B5] text-xl md:text-2xl font-semibold mt-3 tracking-wide">
                Strategic Deployments &amp; Engineering Assignments
              </p>
            </div>
          ) : isLantern ? (
            <div>
              <p className="font-mono text-xs text-[#00FF66] uppercase tracking-[0.28em] mb-3">
                Corps Mission Records
              </p>
              <h3 className="font-orbitron text-4xl sm:text-5xl md:text-6xl text-[#F5FFF8] uppercase tracking-wider font-extrabold">
                Mission <span className="text-[#00FF66] emerald-text-glow">Timeline</span>
              </h3>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#00FF66] to-transparent mx-auto mt-4"></div>
              <p className="font-rajdhani text-[#A5B8AC] text-xl md:text-2xl font-semibold mt-3 tracking-wide">
                Professional Deployments &amp; Engineering Assignments
              </p>
            </div>
          ) : (
            <div>
              <div className="bg-[#FFDE00] text-black border-4 border-black px-4 py-1.5 -rotate-2 font-comic text-xl uppercase tracking-wider shadow-[4px_4px_0px_0px_#FF375F] mb-4 inline-block">
                Mission Timeline
              </div>
              <h3 className="font-comic text-5xl md:text-6xl text-[#F5F5F5] uppercase tracking-tighter drop-shadow-[4px_4px_0px_#2A7FFF]">
                Work Experience
              </h3>
              <p className="font-marker text-[#2A7FFF] text-xl mt-3 opacity-90">
                Professional Roles & Deployments Across the Tech-Verse
              </p>
            </div>
          )}
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Timeline Spine for Desktop */}
          <div 
            className={`absolute left-1/2 transform -translate-x-1/2 hidden md:block rounded-full ${
              isGotham
                ? 'w-px h-full bg-gradient-to-b from-[#E50922] via-[#76000F] to-transparent shadow-[0_0_10px_rgba(229,9,34,0.45)]'
                : isPanther
                ? 'w-[2px] h-full bp-vibranium-beam'
                : isLantern
                ? 'w-[2px] h-full gl-energy-beam'
                : 'w-1.5 h-full bg-gradient-to-b from-[#FF375F] via-[#2A7FFF] to-[#FFDE00] opacity-40'
            }`}
          ></div>

          {/* Left Timeline Spine for Mobile */}
          <div 
            className={`absolute left-6 top-0 h-full md:hidden rounded-full ${
              isGotham
                ? 'w-px bg-gradient-to-b from-[#E50922] via-[#76000F] to-transparent'
                : isPanther
                ? 'w-[2px] bp-vibranium-beam'
                : isLantern
                ? 'w-[2px] gl-energy-beam'
                : 'w-1 bg-gradient-to-b from-[#FF375F] via-[#2A7FFF] to-[#FFDE00] opacity-30'
            }`}
          ></div>

          <div className="space-y-12 md:space-y-16">
            {EXPERIENCE_DATA.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              const isRevealed = Boolean(visibleMap[exp.id]);
              return (
                <div
                  key={exp.id}
                  data-exp-id={exp.id}
                  ref={(el) => { itemRefs.current[idx] = el; }}
                  className="relative flex flex-col md:flex-row items-center group"
                >
                  {/* Left Column (Desktop) */}
                  <div
                    className={`w-full md:w-1/2 pl-14 md:pl-0 ${
                      isEven ? 'md:pr-14 md:text-right' : 'md:order-2 md:pl-14 md:text-left'
                    }`}
                  >
                    {isGotham ? (
                      /* Crimson Gotham Classified Operations Card */
                      <div
                        className="group relative bg-[#100D12]/95 border border-[#38202A] p-6 md:p-8 rounded-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E50922] shadow-[0_12px_32px_rgba(0,0,0,0.65)] hover:shadow-[0_12px_35px_rgba(229,9,34,0.16)] cursor-default overflow-hidden text-left"
                      >
                        {/* Top Crimson Hairline */}
                        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#E50922] via-[#76000F] to-transparent opacity-80"></div>

                        {/* Classification Label */}
                        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-sm bg-[#171116] border border-[#38202A] text-[#E50922] text-[10px] font-mono uppercase tracking-[0.2em] mb-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E50922]"></span>
                          <span>CLASSIFIED OPERATION // 0{idx + 1}</span>
                        </div>

                        {/* Role */}
                        <h4 className="font-gotham-display text-3xl md:text-[2rem] font-extrabold text-[#F5F1F2] uppercase tracking-wide mb-1 group-hover:text-[#FF5267] transition-colors">
                          {exp.role}
                        </h4>

                        {/* Company & Location */}
                        <div className="flex flex-wrap items-center gap-2 mb-4 font-gotham-body text-base font-semibold text-[#A7A0A4]">
                          <span className="text-[#F5F1F2]">{exp.company}</span>
                          {exp.location && (
                            <>
                              <span className="text-[#716970]">·</span>
                              <span className="text-[#716970]">{exp.location}</span>
                            </>
                          )}
                        </div>

                        {/* Timeline & Employment Type */}
                        <div className="flex flex-wrap gap-2.5 items-center mb-4">
                          <div className="inline-flex items-center gap-2 bg-[#0A080B] border border-[#38202A] px-3 py-1 rounded-sm text-xs font-mono text-[#F5F1F2]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E50922]"></span>
                            <span>{exp.timeline}</span>
                          </div>
                          {exp.employmentType && (
                            <span className="text-[11px] font-mono uppercase bg-[#171116] border border-[#38202A] text-[#A7A0A4] px-2.5 py-1 rounded-sm">
                              {exp.employmentType}
                            </span>
                          )}
                        </div>

                        {exp.description && (
                          <p className="font-gotham-body text-sm sm:text-base text-[#A7A0A4] mb-4 leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                          <ul className="space-y-2.5 font-gotham-body text-sm sm:text-base text-[#F5F1F2]/85 text-left mb-4">
                            {exp.bulletPoints.map((point, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2.5">
                                <span className="text-[#E50922] text-xs mt-1.5">▸</span>
                                <span className="leading-snug">{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-4 pt-3 border-t border-[#38202A]/80 flex items-center justify-between text-[10px] font-mono text-[#716970] uppercase tracking-[0.18em]">
                          <span>GOTHAM SURVEILLANCE // LOGGED</span>
                          <span className="text-[#FF5267]">VERIFIED RECORD</span>
                        </div>
                      </div>
                    ) : isPanther ? (
                      /* Black Panther Vibranium Deployment Record Card */
                      <div
                        className={`bp-chamfer-frame transition-transform duration-500 hover:-translate-y-1 cursor-default ${
                          isRevealed ? 'translate-y-0' : 'translate-y-2'
                        }`}
                      >
                        <div
                          onMouseMove={handleCardPointerMove}
                          className="bp-chamfer-inner p-6 md:p-8 text-left"
                        >
                          {/* Top Geometric Separator */}
                          <div className="w-full h-px bg-gradient-to-r from-[#7B2CFF] via-[#00E5FF]/55 to-transparent mb-4"></div>

                          {/* Requested Metadata Labels */}
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] mb-2.5 tabular-nums">
                            <span className="text-[#A9B3C1]">
                              Deployment Record <span aria-hidden="true" className="text-[#7B2CFF]">·</span> 0{idx + 1}
                            </span>
                            <span className="text-[#00E5FF]">
                              System Status: Logged
                            </span>
                          </div>

                          {/* Role */}
                          <h4 className="font-orbitron text-2xl md:text-[1.85rem] font-bold text-[#F5F5F5] tracking-wide mb-1 group-hover:text-[#C09CFF] transition-colors leading-tight">
                            {exp.role}
                          </h4>

                          {/* Company & Location */}
                          <div className="flex flex-wrap items-center gap-2 font-rajdhani text-xl md:text-2xl font-semibold text-[#A7A5B5] mb-4">
                            <span className="text-[#A9B3C1]">{exp.company}</span>
                            {exp.location && (
                              <>
                                <span aria-hidden="true" className="text-[#7B2CFF]">·</span>
                                <span className="text-[#A7A5B5] text-lg">{exp.location}</span>
                              </>
                            )}
                          </div>

                          {/* Timeline Metadata */}
                          <div className="flex flex-wrap gap-2 items-center text-xs font-mono text-[#00E5FF] mb-4 pb-3 border-b border-[#7B2CFF]/25 tabular-nums">
                            <span>{exp.timeline}</span>
                            {exp.employmentType && (
                              <>
                                <span aria-hidden="true" className="text-[#A7A5B5]/50">·</span>
                                <span className="text-[#A9B3C1] uppercase">{exp.employmentType}</span>
                              </>
                            )}
                          </div>

                          {exp.description && (
                            <p className="text-base font-rajdhani text-[#F5F5F5]/88 mb-3 leading-relaxed">
                              {exp.description}
                            </p>
                          )}

                          {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                            <ul className="space-y-2 text-sm md:text-base font-rajdhani text-[#A7A5B5] text-left">
                              {exp.bulletPoints.map((point, pIdx) => (
                                <li key={pIdx} className="flex items-start gap-2.5">
                                  <span className="text-[#00E5FF] text-xs mt-1.5" aria-hidden="true">◆</span>
                                  <span className="leading-snug">{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    ) : isLantern ? (
                      /* Green Lantern Corps Mission Record Card */
                      <div
                        onMouseMove={handleCardPointerMove}
                        className={`gl-construct-card gl-border-trace p-6 md:p-8 text-left transition-all duration-500 hover:-translate-y-1 cursor-default ${
                          isRevealed ? 'border-[#00FF66]/45 shadow-[0_0_24px_rgba(0,255,102,0.1)] translate-y-0' : 'translate-y-2'
                        }`}
                      >
                        {/* Requested Metadata Labels */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.18em] mb-2.5 tabular-nums">
                          <span className="text-[#A5B8AC]">
                            Mission Record <span aria-hidden="true" className="text-[#00FF66]">·</span> 0{idx + 1}
                          </span>
                          <span className="text-[#7CFFB2]">
                            Deployment Status: Verified
                          </span>
                        </div>

                        {/* Role */}
                        <h4 className="font-orbitron text-2xl md:text-[1.85rem] font-bold text-[#F5FFF8] tracking-wide mb-1 group-hover:text-[#00FF66] transition-colors leading-tight">
                          {exp.role}
                        </h4>

                        {/* Company & Location */}
                        <div className="flex flex-wrap items-center gap-2 font-rajdhani text-xl md:text-2xl font-semibold text-[#A5B8AC] mb-4">
                          <span className="text-[#F5FFF8]">{exp.company}</span>
                          {exp.location && (
                            <>
                              <span aria-hidden="true" className="text-[#00FF66]">·</span>
                              <span className="text-[#A5B8AC] text-lg">{exp.location}</span>
                            </>
                          )}
                        </div>

                        {/* Timeline Metadata */}
                        <div className="flex flex-wrap gap-2 items-center text-xs font-mono text-[#00FF66] mb-4 pb-3 border-b border-[#00FF66]/20 tabular-nums">
                          <span>{exp.timeline}</span>
                          {exp.employmentType && (
                            <>
                              <span aria-hidden="true" className="text-[#A5B8AC]/50">·</span>
                              <span className="text-[#A5B8AC] uppercase">{exp.employmentType}</span>
                            </>
                          )}
                        </div>

                        {exp.description && (
                          <p className="text-base font-rajdhani text-[#F5FFF8]/88 mb-3 leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                          <ul className="space-y-2 text-sm md:text-base font-rajdhani text-[#A5B8AC] text-left">
                            {exp.bulletPoints.map((point, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2.5">
                                <span className="text-[#00FF66] text-xs mt-1.5" aria-hidden="true">◈</span>
                                <span className="leading-snug">{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : (
                      /* Spider-Man Card with Comic Details */
                      <div
                        className={`group relative bg-[#151735] border-4 border-black p-6 md:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2 cursor-default ${
                          isEven
                            ? 'shadow-[8px_8px_0px_0px_#2A7FFF] hover:shadow-[12px_12px_0px_0px_#FF375F]'
                            : 'shadow-[8px_8px_0px_0px_#FF375F] hover:shadow-[12px_12px_0px_0px_#2A7FFF]'
                        }`}
                      >
                        {/* Comic Action Sound Badge */}
                        <div className="absolute top-3 right-3 bg-[#FFDE00] border-2 border-black font-comic text-black text-xs px-2 py-0.5 rotate-3 uppercase tracking-wider shadow-[2px_2px_0px_0px_#000]">
                          PAGE #{idx + 1}
                        </div>

                        {/* Spider-sense aura hover effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#FF375F]/20 to-[#2A7FFF]/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-lg transition-opacity -z-10"></div>

                        {/* Comic Halftone Corner Detail */}
                        <div className="absolute bottom-0 right-0 w-20 h-20 comic-dots opacity-20 pointer-events-none rounded-br-xl"></div>

                        {/* Role */}
                        <h4 className="font-comic text-2xl md:text-4xl text-[#FF375F] tracking-wide mb-2 group-hover:text-[#FFDE00] transition-colors leading-tight">
                          {exp.role}
                        </h4>

                        {/* Company */}
                        <p className="font-marker text-xl md:text-2xl text-[#F5F5F5] mb-4">
                          {exp.company}
                        </p>

                        {/* Timeline */}
                        <div className="flex flex-wrap gap-2 items-center mb-3">
                          <div className="inline-block bg-black/50 border-2 border-[#FFDE00]/40 px-3.5 py-1 rounded-lg">
                            <span className="font-comic text-base md:text-lg text-[#FFDE00] tracking-wider uppercase">
                              {exp.timeline}
                            </span>
                          </div>
                          {exp.employmentType && (
                            <span className="text-xs font-mono uppercase bg-[#2A7FFF]/20 border border-[#2A7FFF]/40 text-[#2A7FFF] px-2.5 py-1 rounded">
                              {exp.employmentType}
                            </span>
                          )}
                        </div>

                        {exp.description && (
                          <p className="text-sm font-sans text-[#F5F5F5]/80 mb-3 leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                          <ul className="space-y-1.5 text-xs md:text-sm font-sans text-[#F5F5F5]/70 text-left">
                            {exp.bulletPoints.map((point, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2">
                                <span className="text-[#FF375F] font-bold text-sm">›</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-comic text-[#2A7FFF] uppercase tracking-wider">
                          <span>DAILY BUGLE FIELD NOTEBOOK</span>
                          <span className="text-[#FFDE00]">VERIFIED</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Center Node / Dot (Desktop) */}
                  <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center z-20 transition-all duration-300 group-hover:scale-115 ${
                    isGotham
                      ? 'w-8 h-8 rounded-full bg-[#050507] border border-[#E50922] shadow-[0_0_16px_rgba(229,9,34,0.65)]'
                      : isPanther
                      ? `w-8 h-8 rotate-45 bg-[#08090D] border border-[#7B2CFF] ${isRevealed ? 'shadow-[0_0_16px_rgba(0,229,255,0.45),0_0_10px_rgba(123,44,255,0.65)]' : ''}`
                      : isLantern
                      ? `w-8 h-8 rounded-full bg-[#050D0A] border border-[#00FF66] ${isRevealed ? 'shadow-[0_0_18px_rgba(0,255,102,0.65)]' : ''}`
                      : 'w-8 h-8 rounded-full bg-[#0A0B1E] border-4 border-black'
                  }`}>
                    <div
                      className={`w-3 h-3 ${
                        isGotham
                          ? 'rounded-full bg-[#E50922] shadow-[0_0_10px_#FF1738] animate-pulse'
                          : isPanther
                          ? 'bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]'
                          : isLantern
                          ? 'rounded-full bg-[#00FF66] shadow-[0_0_10px_#7CFFB2]'
                          : isEven ? 'rounded-full bg-[#FF375F] animate-pulse' : 'rounded-full bg-[#2A7FFF] animate-pulse'
                      }`}
                    ></div>
                  </div>

                  {/* Mobile Node Dot */}
                  <div className={`absolute left-6 top-8 -translate-x-1/2 md:hidden flex items-center justify-center z-20 ${
                    isGotham
                      ? 'w-6 h-6 rounded-full bg-[#050507] border border-[#E50922] shadow-[0_0_12px_rgba(229,9,34,0.65)]'
                      : isPanther
                      ? 'w-6 h-6 rotate-45 bg-[#08090D] border border-[#7B2CFF] shadow-[0_0_10px_rgba(0,229,255,0.45)]'
                      : isLantern
                      ? 'w-6 h-6 rounded-full bg-[#050D0A] border border-[#00FF66] shadow-[0_0_12px_rgba(0,255,102,0.6)]'
                      : 'w-6 h-6 rounded-full bg-[#0A0B1E] border-4 border-black'
                  }`}>
                    <div className={`w-2 h-2 ${
                      isGotham ? 'rounded-full bg-[#E50922] animate-pulse' : isPanther ? 'bg-[#00E5FF]' : isLantern ? 'rounded-full bg-[#00FF66]' : 'rounded-full bg-[#FF375F] animate-pulse'
                    }`}></div>
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div
                    className={`hidden md:block md:w-1/2 ${
                      isEven ? 'md:order-2' : 'md:order-1'
                    }`}
                  ></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer attribution line */}
        <div className="mt-16 text-center">
          <div className={`inline-flex items-center gap-3 px-5 py-2 backdrop-blur-sm ${
            isGotham
              ? 'bg-[#100D12]/95 border border-[#38202A] text-[#A7A0A4] rounded-sm'
              : isPanther
              ? 'border-b border-[#7B2CFF]/40 text-[#A9B3C1]'
              : isLantern
              ? 'border-b border-[#00FF66]/35 text-[#A5B8AC]'
              : 'rounded-xl bg-black/40 border-2 border-white/10 text-[#F5F5F5]/70'
          }`}>
            <span className={isGotham ? 'text-[#E50922] font-bold' : isPanther ? 'text-[#00E5FF] font-bold' : isLantern ? 'text-[#00FF66] font-bold' : 'text-[#FF375F] font-bold'}>
              {isGotham ? '▸' : isPanther ? '◆' : isLantern ? '◈' : '›'}
            </span>
            <span className={isGotham ? 'font-mono text-xs uppercase tracking-wider text-[#F5F1F2]' : isPanther ? 'font-mono text-xs uppercase tracking-[0.2em] text-[#A9B3C1]' : isLantern ? 'font-mono text-xs uppercase tracking-[0.2em] text-[#A5B8AC]' : 'font-comic text-base tracking-wide'}>
              {isGotham ? 'WAYNE ENTERPRISES // CLASSIFIED FIELD DEPLOYMENT LOG' : isPanther ? 'Wakanda Design Group · Vibranium Deployment Log' : isLantern ? 'Sector 2814 · Corps Mission Archive' : 'Dimension-hopping across production codebases'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceWeb;
