import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  const { theme } = useTheme();
  const isGotham = theme === 'batman-crimson';
  const isLantern = theme === 'green-lantern';
  const isPanther = theme === 'black-panther';

  if (isGotham) {
    return (
      <footer className="relative py-20 px-6 md:px-10 bg-[#050507] border-t border-[#38202A] overflow-hidden transition-colors duration-400">
        {/* Subtle Crimson Radial Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 65% 55% at 50% 80%, rgba(229, 9, 34, 0.1), rgba(118, 0, 15, 0.06) 45%, transparent 75%)',
          }}
        ></div>

        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-[#100D12] border border-[#38202A] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50922] animate-pulse"></span>
            <span className="font-mono text-xs text-[#E50922] uppercase tracking-[0.25em]">
              ENCRYPTED BAT-SIGNAL UPLINK
            </span>
          </div>

          <h3 className="font-gotham-display text-4xl sm:text-5xl font-extrabold uppercase tracking-wide text-[#F5F1F2] crimson-text-glow">
            ESTABLISH SECURE CHANNEL
          </h3>
          <p className="mt-2 font-gotham-body text-base sm:text-lg text-[#A7A0A4]">
            Every great mission begins with a connection.
          </p>

          {/* Crimson-Bordered Email Box + Primary CTA */}
          <div className="mt-8 mb-10 flex flex-col sm:flex-row items-center gap-4">
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="bg-[#100D12] border border-[#38202A] hover:border-[#E50922] px-6 py-3.5 rounded-sm flex items-center gap-3 transition-colors group"
            >
              <svg className="w-5 h-5 text-[#E50922]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="font-mono text-[#F5F1F2] text-sm sm:text-base tracking-wider group-hover:text-[#FF5267] transition-colors">
                {SOCIAL_LINKS.email}
              </span>
            </a>

            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="px-7 py-3.5 bg-[#E50922] hover:bg-[#FF1738] text-[#F5F1F2] font-gotham-display font-bold text-base tracking-[0.14em] uppercase rounded-sm border border-[#FF5267]/50 shadow-[0_0_20px_rgba(229,9,34,0.35)] hover:shadow-[0_0_28px_rgba(255,23,56,0.6)] transition-all whitespace-nowrap"
            >
              SEND TRANSMISSION →
            </a>
          </div>

          {/* Strictly LinkedIn & X ONLY in Footer */}
          <div className="flex items-center justify-center gap-5 mb-8">
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn Profile"
              className="flex items-center justify-center w-12 h-12 rounded-sm bg-[#100D12] border border-[#38202A] text-[#A7A0A4] hover:border-[#E50922] hover:text-[#FF5267] transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>

            <a
              href={SOCIAL_LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              title="Twitter / X Profile"
              className="flex items-center justify-center w-12 h-12 rounded-sm bg-[#100D12] border border-[#38202A] text-[#A7A0A4] hover:border-[#E50922] hover:text-[#FF5267] transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
              </svg>
            </a>
          </div>

          <p className="font-mono text-xs text-[#716970] tracking-widest uppercase">
            © {new Date().getFullYear()} Akash Pratap Singh · Gotham Mode
          </p>
        </div>
      </footer>
    );
  }

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <footer 
      className={`relative py-20 px-6 md:px-10 overflow-hidden transition-colors duration-400 ${
        isPanther
          ? 'bp-section-secondary bp-wakanda-lattice bp-contact-zone'
          : isLantern 
          ? 'gl-section-secondary gl-contact-zone' 
          : 'bg-[#0A0B1E] border-t-8 border-black'
      }`}
    >
      {/* Seamless top section transition hairline */}
      {isPanther && <div aria-hidden="true" className="bp-divider-top absolute top-0 left-0 right-0 h-px"></div>}
      {isLantern && <div aria-hidden="true" className="gl-divider-top absolute top-0 left-0 right-0 h-px"></div>}
      {/* Subtle Theme-Scoped Ambient Motif behind Contact Block */}
      {isLantern && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 60% 70% at 50% 55%, rgba(0, 255, 102, 0.1) 0%, rgba(0, 143, 76, 0.05) 42%, transparent 76%)',
            }}
            aria-hidden="true"
          ></div>
          <svg
            className="gl-contact-ring absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] opacity-30 pointer-events-none"
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="160" cy="160" r="144" stroke="#008F4C" strokeWidth="1" strokeDasharray="6 10" />
            <circle cx="160" cy="160" r="118" stroke="#00FF66" strokeWidth="1" strokeOpacity="0.55" />
            <circle cx="160" cy="160" r="88" stroke="#7CFFB2" strokeWidth="0.9" strokeOpacity="0.5" className="gl-core-breathe" style={{ transformOrigin: '160px 160px' }} />
            <circle cx="160" cy="160" r="54" stroke="#00FF66" strokeWidth="0.6" strokeDasharray="3 7" strokeOpacity="0.35" />
          </svg>
        </>
      )}

      {isPanther && (
        <>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 62% 70% at 50% 55%, rgba(123, 44, 255, 0.15) 0%, rgba(76, 29, 149, 0.08) 40%, rgba(0, 229, 255, 0.04) 64%, transparent 80%)',
            }}
            aria-hidden="true"
          ></div>
          <svg
            className="bp-contact-pulse absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] opacity-35 pointer-events-none"
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="160,18 286,90 286,230 160,302 34,230 34,90"
              stroke="#7B2CFF"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <polygon
              points="160,52 256,108 256,212 160,268 64,212 64,108"
              stroke="#00E5FF"
              strokeWidth="0.9"
              strokeDasharray="8 8"
              strokeOpacity="0.5"
              className="bp-kinetic-breathe"
              style={{ transformOrigin: '160px 160px' }}
            />
            <polygon
              points="160,92 220,126 220,194 160,228 100,194 100,126"
              stroke="#7B2CFF"
              strokeWidth="0.8"
              strokeOpacity="0.45"
            />
            <path d="M126 112L160 72L194 112" stroke="#7B2CFF" strokeWidth="1.2" strokeOpacity="0.6" />
            <path d="M126 208L160 248L194 208" stroke="#00E5FF" strokeWidth="1.2" strokeOpacity="0.45" />
          </svg>
        </>
      )}

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        {/* Thematic Transmission Header Badge */}
        <div className="mb-6 text-center">
          {isPanther ? (
            <>
              <p className="font-mono text-xs text-[#00E5FF] uppercase tracking-[0.28em] mb-2">
                Kimoyo Satellite Uplink · Birnin Zana
              </p>
              <h3 className="font-orbitron text-3xl sm:text-4xl font-extrabold uppercase tracking-wider text-[#F5F5F5]">
                Initiate <span className="text-[#7B2CFF] vibranium-text-glow">Contact</span>
              </h3>
            </>
          ) : isLantern ? (
            <>
              <p className="font-mono text-xs text-[#00FF66] uppercase tracking-[0.28em] mb-2">
                Sector 2814 Recharge Dock · Oa Beacon
              </p>
              <h3 className="font-orbitron text-3xl sm:text-4xl font-extrabold uppercase tracking-wider text-[#F5FFF8]">
                Open <span className="text-[#00FF66] emerald-text-glow">Channel</span>
              </h3>
            </>
          ) : (
            <div className="inline-block bg-[#FFDE00] border-2 border-black font-comic text-xs px-3 py-1 -rotate-2 text-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#FF375F]">
              THWIP! Drop a message in the web!
            </div>
          )}
        </div>

        {/* Email Capsule / Bubble */}
        <div className={`relative mb-10 ${!isLantern && !isPanther ? 'animate-bounce' : ''}`}>
          {isPanther ? (
            <div className="bp-chamfer-frame">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                onMouseMove={handlePointerMove}
                className="bp-chamfer-inner px-8 py-4 flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D]"
              >
                <svg className="w-5 h-5 text-[#00E5FF] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span className="font-orbitron text-[#F5F5F5] text-base sm:text-lg md:text-xl font-bold tracking-wider group-hover:text-[#00E5FF] transition-colors">
                  {SOCIAL_LINKS.email}
                </span>
              </a>
            </div>
          ) : isLantern ? (
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              onMouseMove={handlePointerMove}
              className="gl-construct-card gl-border-trace px-8 py-4 flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF66] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050D0A]"
            >
              <svg className="w-5 h-5 text-[#00FF66] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="font-orbitron text-[#F5FFF8] text-base sm:text-lg md:text-xl font-bold tracking-wider group-hover:text-[#00FF66] transition-colors">
                {SOCIAL_LINKS.email}
              </span>
            </a>
          ) : (
            <div>
              <div className="bg-white border-4 border-black px-8 py-4 rounded-[2rem] text-center shadow-[4px_4px_0px_0px_#FF375F]">
                <a 
                  href={`mailto:${SOCIAL_LINKS.email}`} 
                  className="font-comic text-black text-2xl lowercase hover:text-[#FF375F] transition-colors"
                >
                  {SOCIAL_LINKS.email}
                </a>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-r-4 border-b-4 border-black transform rotate-45"></div>
            </div>
          )}
        </div>

        {/* Social Links (Strictly LinkedIn, X only in footer) */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 mb-8">
          {/* LinkedIn */}
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn Profile"
            aria-label="LinkedIn Profile"
            className={`group relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
              isPanther
                ? 'bp-chamfer-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D]'
                : isLantern
                ? 'gl-construct-card text-[#00FF66] hover:text-[#7CFFB2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF66] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050D0A]'
                : 'rounded-xl hover:scale-110 bg-[#2A7FFF] border-4 border-black text-black shadow-[4px_4px_0px_0px_#FFDE00]'
            }`}
          >
            {isPanther ? (
              <span className="bp-chamfer-inner flex items-center justify-center text-[#A9B3C1] group-hover:text-[#00E5FF] transition-colors">
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </span>
            ) : (
              <svg className="w-7 h-7 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            )}
            {!isLantern && !isPanther && (
              <div className="absolute -inset-2 border-2 border-[#2A7FFF] rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-sm"></div>
            )}
          </a>
          
          {/* Twitter / X */}
          <a
            href={SOCIAL_LINKS.twitter}
            target="_blank"
            rel="noopener noreferrer"
            title="Twitter / X Profile"
            aria-label="Twitter / X Profile"
            className={`group relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
              isPanther
                ? 'bp-chamfer-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090D]'
                : isLantern
                ? 'gl-construct-card text-[#00FF66] hover:text-[#7CFFB2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF66] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050D0A]'
                : 'rounded-xl hover:scale-110 bg-[#FF375F] border-4 border-black text-black shadow-[4px_4px_0px_0px_#FFDE00]'
            }`}
          >
            {isPanther ? (
              <span className="bp-chamfer-inner flex items-center justify-center text-[#A9B3C1] group-hover:text-[#00E5FF] transition-colors">
                <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                </svg>
              </span>
            ) : (
              <svg className="w-7 h-7 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
              </svg>
            )}
            {!isLantern && !isPanther && (
              <div className="absolute -inset-2 border-2 border-[#FF375F] rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-sm"></div>
            )}
          </a>
        </div>

        {/* Footer Attribution Tagline */}
        {isPanther ? (
          <p className="font-mono text-[#A7A5B5]/80 text-center tracking-[0.18em] uppercase text-xs">
            © {new Date().getFullYear()} Akash Pratap Singh · Wakanda Design Group
          </p>
        ) : isLantern ? (
          <p className="font-mono text-[#A5B8AC]/80 text-center tracking-[0.18em] uppercase text-xs">
            © {new Date().getFullYear()} Akash Pratap Singh · Sector 2814
          </p>
        ) : (
          <p className="font-marker text-[#2A7FFF] text-center opacity-50">
            © {new Date().getFullYear()} Akash Pratap Singh | Handcrafted in the Multiverse
          </p>
        )}
      </div>
    </footer>
  );
};

export default Footer;
