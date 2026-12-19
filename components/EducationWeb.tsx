import React from 'react';
import { EDUCATION_DATA } from '../constants';
import { useTheme } from '../context/ThemeContext';

const EducationWeb: React.FC = () => {
  const { theme } = useTheme();
  const isGotham = theme === 'batman-crimson';
  const isLantern = theme === 'green-lantern';
  const isPanther = theme === 'black-panther';

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section 
      id="education" 
      className={`py-24 px-6 md:px-12 relative overflow-hidden transition-colors duration-400 ${
        isGotham ? 'bg-[#0A080B]' : isPanther ? 'bp-section-primary bp-wakanda-lattice' : isLantern ? 'gl-section-primary' : 'bg-[#0A0B1E]'
      }`}
    >
      {/* Seamless top section transition hairline */}
      {isPanther && <div aria-hidden="true" className="bp-divider-top absolute top-0 left-0 right-0 h-px"></div>}
      {isLantern && <div aria-hidden="true" className="gl-divider-top absolute top-0 left-0 right-0 h-px"></div>}
      {/* Background radial glow */}
      {isGotham ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(229,9,34,0.07)_0%,_rgba(118,0,15,0.04)_45%,_transparent_70%)] pointer-events-none"></div>
      ) : isPanther ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_65%_55%_at_50%_50%,_rgba(123,44,255,0.1)_0%,_rgba(76,29,149,0.07)_38%,_rgba(0,229,255,0.04)_62%,_transparent_80%)] pointer-events-none"></div>
      ) : isLantern ? (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_65%_55%_at_50%_50%,_rgba(0,255,102,0.08)_0%,_rgba(0,143,76,0.05)_45%,_transparent_78%)] pointer-events-none"></div>
      ) : (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(42,127,255,0.05)_0%,_transparent_70%)] pointer-events-none"></div>
      )}

      <div className="max-w-5xl mx-auto relative z-10">
        {isGotham ? (
          <div className="mb-20 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#100D12] border border-[#38202A] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E50922] animate-pulse"></span>
              <span className="font-mono text-xs text-[#E50922] uppercase tracking-[0.25em]">
                WAYNE FOUNDATION ARCHIVES // SCHOLAR RECORD
              </span>
            </div>
            <h3 className="font-gotham-display text-4xl sm:text-5xl md:text-6xl text-[#F5F1F2] uppercase tracking-wide font-extrabold crimson-text-glow">
              ACADEMIC DOSSIER
            </h3>
            <p className="font-gotham-body text-[#A7A0A4] text-lg md:text-xl font-medium mt-2">
              Foundations of Computer Science &amp; Engineering
            </p>
          </div>
        ) : isPanther ? (
          <div className="mb-20 text-center">
            <p className="font-mono text-xs text-[#00E5FF] uppercase tracking-[0.28em] mb-3">
              Birnin Zana Academy Archives
            </p>
            <h3 className="font-orbitron text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] uppercase tracking-wider font-extrabold">
              Academic <span className="text-[#9A5CFF] drop-shadow-[0_0_20px_rgba(123,44,255,0.4)]">Timeline</span>
            </h3>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#7B2CFF] to-[#00E5FF] mx-auto mt-4"></div>
            <p className="font-rajdhani text-[#A7A5B5] text-xl font-semibold mt-3 tracking-wide">
              Foundations of Computer Science &amp; Algorithmic Excellence
            </p>
          </div>
        ) : isLantern ? (
          <div className="mb-20 text-center">
            <p className="font-mono text-xs text-[#00FF66] uppercase tracking-[0.28em] mb-3">
              Oa Academy Archives
            </p>
            <h3 className="font-orbitron text-4xl sm:text-5xl md:text-6xl text-[#F5FFF8] uppercase tracking-wider font-extrabold">
              Academic <span className="text-[#00FF66] emerald-text-glow">Timeline</span>
            </h3>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#00FF66] to-transparent mx-auto mt-4"></div>
            <p className="font-rajdhani text-[#A5B8AC] text-xl font-semibold mt-3 tracking-wide">
              Foundations of Computer Science &amp; Algorithmic Willpower
            </p>
          </div>
        ) : (
          <h3 className="font-comic text-5xl mb-20 text-center text-[#FFDE00] uppercase tracking-[0.2em] drop-shadow-[4px_4px_0px_#000]">
            Academic Timeline
          </h3>
        )}

        <div className="relative">
          {/* Central Strand */}
          <div 
            className={`absolute left-1/2 transform -translate-x-1/2 hidden md:block ${
              isGotham
                ? 'w-px h-full bg-gradient-to-b from-[#E50922] via-[#76000F] to-transparent'
                : isPanther
                ? 'w-[2px] h-full bp-vibranium-beam'
                : isLantern
                ? 'w-[2px] h-full gl-energy-beam'
                : 'w-1 h-full bg-gradient-to-b from-[#FF375F] via-[#2A7FFF] to-transparent opacity-20'
            }`}
          ></div>
          
          {EDUCATION_DATA.map((edu, idx) => (
            <div key={idx} className="relative mb-20">
              <div className="flex flex-col md:flex-row items-center gap-12">
                
                <div className="w-full md:w-1/2 md:order-1 text-center md:text-right group">
                  {isGotham ? (
                    /* Crimson Gotham Education Dossier Card */
                    <div className="relative bg-[#100D12]/95 border border-[#38202A] border-t-2 border-t-[#E50922] p-8 rounded-md shadow-[0_12px_32px_rgba(0,0,0,0.65)] group-hover:border-[#E50922] transition-all duration-300 hover:-translate-y-1 cursor-default">
                      <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-sm bg-[#171116] border border-[#38202A] text-[#E50922] text-[10px] font-mono uppercase tracking-[0.2em] mb-3">
                        <span>CLASSIFIED DOSSIER // ACADEMIC RECORD</span>
                      </div>

                      <h4 className="font-gotham-display text-3xl font-extrabold text-[#F5F1F2] uppercase tracking-wide mb-2 group-hover:text-[#FF5267] transition-colors">
                        {edu.degree}
                      </h4>
                      <p className="font-gotham-body text-lg font-semibold text-[#A7A0A4] mb-4">
                        {edu.institution}
                      </p>
                      <div className="flex flex-wrap items-center justify-center md:justify-end gap-3">
                        <span className="text-[#F5F1F2] font-mono tracking-wider uppercase text-xs bg-[#171116] border border-[#38202A] px-3 py-1 rounded-sm">
                          {edu.period}
                        </span>
                        <span className="text-[#FF5267] font-mono tracking-wider uppercase text-xs bg-[#171116] border border-[#E50922]/40 px-3 py-1 rounded-sm font-bold">
                          GPA {edu.gpa}
                        </span>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#38202A]/80 flex items-center justify-between text-[10px] font-mono text-[#716970] uppercase tracking-[0.18em]">
                        <span>WAYNE ARCHIVE</span>
                        <span className="text-[#FF5267]">VERIFIED RECORD</span>
                      </div>

                      {/* Visual Connector Dot */}
                      <div className="absolute top-1/2 -right-[3.75rem] w-6 h-6 bg-[#050507] border border-[#E50922] rounded-full hidden md:flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-125 shadow-[0_0_12px_rgba(229,9,34,0.65)]">
                        <div className="w-2 h-2 bg-[#E50922] rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  ) : isPanther ? (
                    /* Black Panther Education Card — connector sits outside clipped frame */
                    <div className="relative group/card">
                      <div className="bp-chamfer-frame hover:-translate-y-1">
                        <div onMouseMove={handleCardPointerMove} className="bp-chamfer-inner p-8">
                          <p className="font-mono text-[10px] text-[#00E5FF] uppercase tracking-[0.22em] mb-3">
                            Birnin Zana Academic Registry
                          </p>

                          <h4 className="font-orbitron text-2xl md:text-3xl font-bold text-[#F5F5F5] mb-2 group-hover:text-[#00E5FF] transition-colors duration-300">
                            {edu.degree}
                          </h4>
                          <p className="font-rajdhani text-2xl font-bold text-[#A9B3C1] mb-4">
                            {edu.institution}
                          </p>
                          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] tabular-nums">
                            <span className="text-[#F5F5F5]">{edu.period}</span>
                            <span className="text-[#7B2CFF]">·</span>
                            <span className="text-[#00E5FF] font-semibold">GPA {edu.gpa}</span>
                          </div>

                          <div className="mt-5 pt-3 border-t border-[#7B2CFF]/25 flex items-center justify-between text-[10px] font-mono text-[#A7A5B5]/80 uppercase tracking-[0.2em]">
                            <span>Vibranium Registry</span>
                            <span className="text-[#00E5FF]">Honors Distinction</span>
                          </div>
                        </div>
                      </div>

                      {/* Unclipped Diamond Vibranium Node */}
                      <div
                        className="absolute top-1/2 -right-[2.15rem] -translate-y-1/2 w-5 h-5 bg-[#08090D] border-2 border-[#7B2CFF] rotate-45 hidden md:flex items-center justify-center z-20 transition-all duration-300 group-hover:scale-125 group-hover:border-[#00E5FF] shadow-[0_0_12px_rgba(123,44,255,0.65)]"
                        aria-hidden="true"
                      >
                        <div className="w-1.5 h-1.5 bg-[#00E5FF]"></div>
                      </div>
                    </div>
                  ) : isLantern ? (
                    /* Green Lantern Education Card — connector sits outside clipped frame */
                    <div className="relative group/card">
                      <div onMouseMove={handleCardPointerMove} className="gl-construct-card gl-border-trace p-8 hover:-translate-y-1">
                        {/* Hairline Corner Brackets */}
                        <span className="absolute top-0 right-0 w-5 h-px bg-[#00FF66]/70 pointer-events-none" aria-hidden="true"></span>
                        <span className="absolute top-0 right-0 h-5 w-px bg-[#00FF66]/70 pointer-events-none" aria-hidden="true"></span>
                        <span className="absolute bottom-0 left-0 w-5 h-px bg-[#7CFFB2]/50 pointer-events-none" aria-hidden="true"></span>
                        <span className="absolute bottom-0 left-0 h-5 w-px bg-[#7CFFB2]/50 pointer-events-none" aria-hidden="true"></span>

                        <p className="font-mono text-[10px] text-[#7CFFB2] uppercase tracking-[0.22em] mb-3">
                          Oa Citadel Scientific Archives
                        </p>

                        <h4 className="font-orbitron text-2xl md:text-3xl font-bold text-[#F5FFF8] mb-2 group-hover:text-[#00FF66] transition-colors duration-300">
                          {edu.degree}
                        </h4>
                        <p className="font-rajdhani text-2xl font-bold text-[#A5B8AC] mb-4">
                          {edu.institution}
                        </p>
                        <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] tabular-nums">
                          <span className="text-[#F5FFF8]">{edu.period}</span>
                          <span className="text-[#008F4C]">·</span>
                          <span className="text-[#00FF66] font-semibold">GPA {edu.gpa}</span>
                        </div>

                        <div className="mt-5 pt-3 border-t border-[#00FF66]/20 flex items-center justify-between text-[10px] font-mono text-[#A5B8AC]/80 uppercase tracking-[0.2em]">
                          <span>Willpower &amp; Logic Core</span>
                          <span className="text-[#00FF66]">Corps Commendation</span>
                        </div>
                      </div>

                      {/* Unclipped Emerald Energy Node */}
                      <div
                        className="absolute top-1/2 -right-[2.15rem] -translate-y-1/2 w-5 h-5 bg-[#050D0A] border-2 border-[#00FF66] rounded-full hidden md:flex items-center justify-center z-20 transition-all duration-300 group-hover:scale-125 shadow-[0_0_14px_rgba(0,255,102,0.7)]"
                        aria-hidden="true"
                      >
                        <div className="w-2 h-2 bg-[#7CFFB2] rounded-full"></div>
                      </div>
                    </div>
                  ) : (
                    /* Spider-Man Education Card */
                    <div className="relative bg-[#151735] border-4 border-black p-8 rounded-2xl shadow-[8px_8px_0px_0px_#2A7FFF] transition-all duration-300 hover:-translate-y-3 hover:rotate-1 hover:shadow-[15px_15px_0px_0px_#FF375F] cursor-default">
                      {/* Spider-sense pulse effect */}
                      <div className="absolute -inset-2 bg-[#FF375F] rounded-3xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500 -z-10 animate-pulse"></div>
                      
                      {/* Comic-style corner dots */}
                      <div className="absolute bottom-0 right-0 w-24 h-24 comic-dots opacity-20 pointer-events-none rounded-br-xl"></div>
                      
                      {/* Comic Report Card Header Tag */}
                      <div className="inline-block bg-[#FFDE00] border-2 border-black font-comic text-xs px-2.5 py-0.5 text-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#000] mb-3">
                        MIDTOWN SCIENCE HONORS
                      </div>

                      <h4 className="font-comic text-3xl text-[#FF375F] mb-2 group-hover:text-[#FFDE00] transition-colors duration-300">{edu.degree}</h4>
                      <p className="font-marker text-xl text-[#F5F5F5] mb-3">{edu.institution}</p>
                      <p className="text-[#2A7FFF] font-bold tracking-widest uppercase text-sm bg-black/30 inline-block px-3 py-1 rounded-md border border-[#2A7FFF]/20">
                        {edu.period}
                      </p>
                      
                      <div className="mt-4 text-[#FFDE00] font-comic text-lg">
                        CUMULATIVE GPA: <span className="text-white font-sans font-bold">{edu.gpa}</span>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-comic text-[#2A7FFF] uppercase tracking-wider">
                        <span>SCIENCE SCHOLAR AWARD</span>
                        <span className="text-[#FFDE00]">VERIFIED BY P. PARKER</span>
                      </div>

                      {/* Visual Connector Dot */}
                      <div className="absolute top-1/2 -right-[3.75rem] w-6 h-6 bg-[#FF375F] border-4 border-black rounded-full hidden md:flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-125 group-hover:bg-[#FFDE00]">
                         <div className="w-1.5 h-1.5 bg-black rounded-full animate-ping"></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="md:w-1/2 md:order-2">
                  {isGotham && (
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#716970] mb-3 text-center md:text-left">
                      CORE COURSEWORK // AUTHORIZED MODULES
                    </p>
                  )}
                  {(isPanther || isLantern) && (
                    <p
                      className={`font-mono text-[11px] uppercase tracking-[0.22em] mb-3.5 text-center md:text-left ${
                        isPanther ? 'text-[#A7A5B5]/85' : 'text-[#A5B8AC]/85'
                      }`}
                    >
                      Core Coursework
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2.5 justify-center md:justify-start">
                    {edu.coursework.map((course, i) => (
                      <div
                        key={i}
                        className={`px-3.5 py-2 transition-all duration-200 cursor-default ${
                          isGotham
                            ? 'rounded-sm bg-[#100D12] border border-[#38202A] font-gotham-body text-sm font-medium text-[#A7A0A4] hover:border-[#E50922] hover:text-[#F5F1F2]'
                            : isPanther
                            ? 'bg-[#11101B]/95 border border-[#7B2CFF]/35 font-rajdhani text-sm font-semibold text-[#F5F5F5]/90 hover:border-[#00E5FF]/80 hover:text-[#00E5FF] [clip-path:polygon(8px_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%,0_8px)]'
                            : isLantern
                            ? 'bg-[#0A1912]/95 border border-[#00FF66]/25 font-rajdhani text-sm font-semibold text-[#F5FFF8]/90 hover:border-[#00FF66]/75 hover:text-[#00FF66] [clip-path:polygon(7px_0,100%_0,100%_calc(100%-7px),calc(100%-7px)_100%,0_100%,0_7px)]'
                            : 'rounded-lg font-rajdhani text-sm font-semibold transform hover:scale-105 bg-black/60 border-2 border-black text-[#F5F5F5] hover:border-[#FF375F] hover:text-[#FFDE00] shadow-[3px_3px_0px_0px_#2A7FFF]'
                        }`}
                      >
                        {course}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationWeb;
