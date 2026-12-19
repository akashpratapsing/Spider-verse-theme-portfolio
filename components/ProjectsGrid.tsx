import React, { useState } from "react";
import { PROJECTS } from "../constants";
import { useTheme } from "../context/ThemeContext";

const ProjectsGrid: React.FC = () => {
  const { theme } = useTheme();
  const isLantern = theme === "green-lantern";
  const isPanther = theme === "black-panther";
  const isGotham = theme === "batman-crimson";
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section 
      id="projects" 
      className={`py-24 px-6 md:px-12 relative overflow-hidden transition-colors duration-400 ${
        isGotham ? "bg-[#050507]" : isPanther ? "bp-section-secondary bp-wakanda-lattice" : isLantern ? "gl-section-secondary" : "bg-[#0A0B1E]"
      }`}
    >
      {/* Seamless top section transition hairline */}
      {isPanther && <div aria-hidden="true" className="bp-divider-top absolute top-0 left-0 right-0 h-px"></div>}
      {isLantern && <div aria-hidden="true" className="gl-divider-top absolute top-0 left-0 right-0 h-px"></div>}

      {/* Ambient theme glow */}
      {isPanther && (
        <div aria-hidden="true" className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,_rgba(123,44,255,0.09)_0%,_rgba(76,29,149,0.05)_40%,_rgba(0,229,255,0.03)_68%,_transparent_82%)] pointer-events-none"></div>
      )}
      {isLantern && (
        <div aria-hidden="true" className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,_rgba(0,255,102,0.07)_0%,_rgba(0,143,76,0.04)_44%,_transparent_80%)] pointer-events-none"></div>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16 gap-6">
          {isGotham ? (
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#100D12] border border-[#38202A] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50922] animate-pulse"></span>
                <span className="font-mono text-xs text-[#E50922] uppercase tracking-[0.25em]">
                  DARK KNIGHT DETECTIVE // EVIDENCE ARCHIVE
                </span>
              </div>
              <h3 className="font-gotham-display text-4xl sm:text-5xl md:text-6xl text-[#F5F1F2] uppercase tracking-wide font-extrabold crimson-text-glow">
                GOTHAM CASE FILES
              </h3>
              <p className="font-gotham-body text-[#A7A0A4] text-lg md:text-xl font-medium mt-2">
                Investigations into Software, AI &amp; Engineering
              </p>
            </div>
          ) : isPanther ? (
            <div>
              <p className="font-mono text-xs text-[#00E5FF] uppercase tracking-[0.28em] mb-3">
                Wakanda Design Group · Prototypes
              </p>
              <h3 className="font-orbitron text-4xl sm:text-5xl md:text-6xl text-[#F5F5F5] uppercase tracking-wider font-extrabold">
                Technological <span className="text-[#9A5CFF] drop-shadow-[0_0_20px_rgba(123,44,255,0.4)]">Prototypes</span>
              </h3>
              <div className="w-24 h-px bg-gradient-to-r from-[#7B2CFF] via-[#00E5FF]/70 to-transparent mt-4"></div>
            </div>
          ) : isLantern ? (
            <div>
              <p className="font-mono text-xs text-[#00FF66] uppercase tracking-[0.28em] mb-3">
                Sector 2814 Deployments
              </p>
              <h3 className="font-orbitron text-4xl sm:text-5xl md:text-6xl text-[#F5FFF8] uppercase tracking-wider font-extrabold">
                Interstellar <span className="text-[#00FF66] emerald-text-glow">Projects</span>
              </h3>
              <div className="w-24 h-px bg-gradient-to-r from-[#00FF66] to-transparent mt-4"></div>
            </div>
          ) : (
            <h3 className="font-comic text-5xl text-[#2A7FFF] uppercase tracking-widest">
              Spider-Verse Projects
            </h3>
          )}

          {isGotham ? (
            <div className="bg-[#100D12] border border-[#38202A] text-[#FF5267] px-4 py-2 rounded-sm font-mono text-xs uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E50922]"></span>
              <span>CLASSIFIED // CASE INDEX</span>
            </div>
          ) : isPanther ? (
            <p className="font-mono text-xs text-[#A9B3C1] uppercase tracking-[0.22em] pb-2 border-b border-[#7B2CFF]/40 flex items-center gap-2">
              <span className="text-[#00E5FF]" aria-hidden="true">◆</span>
              <span>Vibranium Research Index</span>
            </p>
          ) : isLantern ? (
            <p className="font-mono text-xs text-[#A5B8AC] uppercase tracking-[0.22em] pb-2 border-b border-[#00FF66]/35 flex items-center gap-2">
              <span className="text-[#00FF66]" aria-hidden="true">◈</span>
              <span>Active Construct Index</span>
            </p>
          ) : (
            <div className="bg-[#FFDE00] text-black border-4 border-black px-4 py-2 rotate-1 font-comic text-2xl uppercase shadow-[4px_4px_0px_0px_#FF375F]">
              Top Secret Projects
            </div>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROJECTS.map((project, pIdx) => {
            if (isGotham) {
              return (
                <div
                  key={project.id}
                  className="group relative bg-[#100D12]/95 border border-[#38202A] p-5 rounded-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E50922] shadow-[0_12px_32px_rgba(0,0,0,0.7)] hover:shadow-[0_12px_36px_rgba(229,9,34,0.18)] flex flex-col justify-between overflow-hidden"
                >
                  {/* Angular Crimson Corner Accent */}
                  <div className="absolute top-0 right-0 w-6 h-6 pointer-events-none">
                    <div className="absolute top-0 right-0 w-full h-0.5 bg-[#E50922]"></div>
                    <div className="absolute top-0 right-0 h-full w-0.5 bg-[#E50922]"></div>
                  </div>

                  <div>
                    {/* Case File Header Strip */}
                    <div className="flex items-center justify-between mb-3 text-[10px] font-mono uppercase tracking-[0.2em]">
                      <span className="text-[#E50922] flex items-center gap-1.5 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E50922]"></span>
                        CASE FILE #00{pIdx + 1}
                      </span>
                      <span className="text-[#716970]">CLASSIFIED</span>
                    </div>

                    {/* Unobstructed Project Image */}
                    <div className="relative overflow-hidden h-52 rounded-sm border border-[#38202A] group-hover:border-[#E50922]/70 transition-colors">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-2 mt-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] uppercase bg-[#171116] border border-[#38202A] text-[#A7A0A4] group-hover:border-[#A3152A] px-2.5 py-0.5 rounded-sm tracking-wider transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h4 className="font-gotham-display text-2xl font-bold uppercase tracking-wide mt-4 mb-2 text-[#F5F1F2] group-hover:text-[#FF5267] transition-colors">
                      {project.title}
                    </h4>
                    <p className="font-gotham-body text-sm sm:text-base text-[#A7A0A4] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-[#38202A]/80">
                    <div className="flex gap-2.5">
                      {(project.link || project.liveDemoUrl) ? (
                        <a
                          href={project.link || project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <button
                            className="w-full py-2.5 px-4 bg-[#E50922] hover:bg-[#FF1738] text-[#F5F1F2] font-gotham-display font-bold text-base uppercase tracking-[0.12em] rounded-sm border border-[#FF5267]/40 shadow-[0_0_16px_rgba(229,9,34,0.3)] hover:shadow-[0_0_24px_rgba(255,23,56,0.55)] transition-all cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                          >
                            <span>INSPECT FILE</span>
                            <span>→</span>
                          </button>
                        </a>
                      ) : null}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2.5 bg-[#0A080B] border border-[#38202A] hover:border-[#E50922] text-[#A7A0A4] hover:text-[#FF5267] rounded-sm flex items-center justify-center transition-all cursor-pointer"
                          title="Source Repository"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            }
            if (isPanther) {
              return (
                <div
                  key={project.id}
                  className="group bp-chamfer-frame hover:-translate-y-1 transition-transform duration-200 flex"
                >
                  <div
                    onMouseMove={handleCardPointerMove}
                    className="bp-chamfer-inner p-5 flex flex-col justify-between"
                  >
                    <div>
                      {/* Research Archive Header Row (clean unboxed text) */}
                      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[#A9B3C1] mb-3 pb-2 border-b border-[#7B2CFF]/25 tabular-nums">
                        <span className="text-[#00E5FF]">Research Archive · 0{pIdx + 1}</span>
                        <span className="text-[#A7A5B5]">WDG</span>
                      </div>

                      {/* Image Panel with subtle holographic sheen */}
                      <div
                        className="bp-holo-sheen relative overflow-hidden h-52 border border-[#7B2CFF]/35 group-hover:border-[#00E5FF]/65 transition-colors bg-[#08090D]"
                        style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
                      >
                        {failedImages[project.id] ? (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141026] to-[#08090D] text-[#A9B3C1] p-4 text-center">
                            <span className="font-orbitron text-sm uppercase tracking-widest text-[#9A5CFF]">{project.title}</span>
                          </div>
                        ) : (
                          <img
                            src={project.image}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            onError={() => setFailedImages(prev => ({ ...prev, [project.id]: true }))}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/75 via-transparent to-transparent pointer-events-none"></div>
                      </div>

                      {/* Unboxed tech stack metadata */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-4 text-xs font-mono text-[#00E5FF]/90">
                        {project.tags.map((tag, tIdx) => (
                          <React.Fragment key={tag}>
                            {tIdx > 0 && <span aria-hidden="true" className="text-[#A9B3C1]/40">·</span>}
                            <span>{tag}</span>
                          </React.Fragment>
                        ))}
                      </div>

                      <h4 className="font-orbitron text-2xl font-bold mt-3 mb-2 text-[#F5F5F5] group-hover:text-[#00E5FF] transition-colors">
                        {project.title}
                      </h4>
                      <p className="font-rajdhani text-base font-medium text-[#A7A5B5] leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 pt-4 border-t border-[#7B2CFF]/25 flex gap-2.5">
                      {(project.link || project.liveDemoUrl) ? (
                        <a
                          href={project.link || project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 focus-visible:outline-none"
                        >
                          <button
                            className="bp-cta-energy w-full py-2.5 px-4 bg-[#7B2CFF] hover:bg-[#8E4AFF] text-[#F5F5F5] font-orbitron font-bold text-xs sm:text-sm uppercase tracking-wider border border-[#00E5FF]/45 hover:shadow-[0_0_18px_rgba(0,229,255,0.4)] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                            style={{ clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)' }}
                          >
                            <span>Inspect Prototype</span>
                            <span className="transition-transform group-hover:translate-x-0.5 text-[#00E5FF]" aria-hidden="true">→</span>
                          </button>
                        </a>
                      ) : null}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2.5 bg-[#0D0B16] border border-[#7B2CFF]/45 hover:border-[#00E5FF] text-[#A9B3C1] hover:text-[#00E5FF] flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
                          style={{ clipPath: 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)' }}
                          title="GitHub Repository"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path fillRule="evenodd" clipRule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            }
            if (isLantern) {
              return (
                <div
                  key={project.id}
                  onMouseMove={handleCardPointerMove}
                  className="group gl-construct-card gl-border-trace p-5 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    {/* Holographic Panel Header */}
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[#A5B8AC] mb-3 pb-2 border-b border-[#00FF66]/20 tabular-nums">
                      <span className="text-[#00FF66]">Construct Archive · 0{pIdx + 1}</span>
                      <span>Sector 2814</span>
                    </div>

                    {/* Image Panel with subtle emerald tint and scanning light effect on hover */}
                    <div
                      className="gl-holo-scan relative overflow-hidden h-52 border border-[#00FF66]/30 group-hover:border-[#00FF66]/75 transition-colors bg-[#050D0A]"
                      style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
                    >
                      {failedImages[project.id] ? (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0A2218] to-[#050D0A] text-[#A5B8AC] p-4 text-center">
                          <span className="font-orbitron text-sm uppercase tracking-widest text-[#00FF66]">{project.title}</span>
                        </div>
                      ) : (
                        <>
                          <img
                            src={project.image}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            onError={() => setFailedImages(prev => ({ ...prev, [project.id]: true }))}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[#00FF66]/[0.08] mix-blend-color group-hover:opacity-0 transition-opacity duration-500 pointer-events-none"
                          ></div>
                        </>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050D0A]/75 via-transparent to-transparent pointer-events-none"></div>
                    </div>

                    {/* Unboxed tech stack metadata */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-4 text-xs font-mono text-[#7CFFB2]/90">
                      {project.tags.map((tag, tIdx) => (
                        <React.Fragment key={tag}>
                          {tIdx > 0 && <span aria-hidden="true" className="text-[#A5B8AC]/40">·</span>}
                          <span>{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>

                    <h4 className="font-orbitron text-2xl font-bold mt-3 mb-2 text-[#F5FFF8] group-hover:text-[#00FF66] transition-colors">
                      {project.title}
                    </h4>
                    <p className="font-rajdhani text-base font-medium text-[#A5B8AC] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-[#00FF66]/20 flex gap-2.5">
                    {(project.link || project.liveDemoUrl) ? (
                      <a
                        href={project.link || project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 focus-visible:outline-none"
                      >
                        <button
                          className="gl-cta-energy w-full py-2.5 px-4 bg-[#00FF66] hover:bg-[#7CFFB2] text-[#050D0A] font-orbitron font-bold text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_16px_rgba(0,255,102,0.28)] hover:shadow-[0_0_24px_rgba(124,255,178,0.55)] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CFFB2]"
                          style={{ clipPath: 'polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px)' }}
                        >
                          <span>Inspect Construct</span>
                          <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
                        </button>
                      </a>
                    ) : null}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2.5 bg-[#081610] border border-[#00FF66]/45 hover:border-[#00FF66] text-[#A5B8AC] hover:text-[#00FF66] flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CFFB2]"
                        style={{ clipPath: 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)' }}
                        title="GitHub Repository"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path fillRule="evenodd" clipRule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              );
            }

            // Spider-Man Original Card with Enhanced Comic Flair
            return (
              <div
                key={project.id}
                className="group relative bg-[#1a1c3d] border-8 border-black p-4 transition-all hover:-translate-y-2 hover:shadow-[15px_15px_0px_0px_#FF375F] flex flex-col justify-between"
              >
                <div>
                  {/* Comic Issue Header Badge */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-[#FFDE00] border-2 border-black font-comic text-xs px-2 py-0.5 text-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#000]">
                      ISSUE #0{pIdx + 1}
                    </span>
                    <span className="font-comic text-xs text-[#2A7FFF] uppercase tracking-widest">
                      MARVEL ED.
                    </span>
                  </div>

                  {/* Slanted Image Panel */}
                  <div className="relative overflow-hidden h-48 border-4 border-black transform -rotate-1 group-hover:rotate-0 transition-transform">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent"></div>
                    <div className="absolute bottom-2 left-2 bg-[#FF375F] border-2 border-black font-comic text-[10px] text-white px-2 py-0.5 uppercase tracking-wider">
                      DAILY BUGLE FEATURE
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-comic text-sm bg-white text-black border-2 border-black px-2 py-0.5 rounded-full shadow-[2px_2px_0px_0px_#2A7FFF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h4 className="font-comic text-3xl mt-4 mb-2 text-[#FF375F] group-hover:text-[#FFDE00] transition-colors">
                    {project.title}
                  </h4>
                  <p className="font-sans text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex gap-2">
                  {(project.link || project.liveDemoUrl) ? (
                    <a
                      href={project.link || project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <button
                        className="w-full py-2 bg-[#2A7FFF] border-2 border-black font-comic text-xl text-white hover:bg-[#FF375F] transition-colors cursor-pointer"
                      >
                        View Intel
                      </button>
                    </a>
                  ) : null}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 bg-black/60 border-2 border-black hover:border-[#FFDE00] text-white hover:text-[#FFDE00] flex items-center justify-center transition-colors cursor-pointer"
                      title="GitHub Repository"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                  )}
                </div>

                {/* Spider-sense border glow */}
                <div className="absolute -inset-1 border-2 border-[#FF375F] opacity-0 group-hover:opacity-100 transition-opacity blur-sm -z-10 animate-pulse"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;
