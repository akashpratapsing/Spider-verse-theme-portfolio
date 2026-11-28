import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { SUPERHERO_THEMES } from '../constants';
import { SuperheroThemeConfig } from '../types';

export const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme, playThemeSound } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<number | null>(null);

  const isLantern = theme === 'green-lantern';
  const isPanther = theme === 'black-panther';
  const isGotham = theme === 'batman-crimson';
  const activeThemes = SUPERHERO_THEMES.filter(t => t.status === 'active');
  const upcomingThemes = SUPERHERO_THEMES.filter(t => t.status === 'upcoming');
  const currentThemeConfig = SUPERHERO_THEMES.find(t => t.id === theme) || SUPERHERO_THEMES[0];

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (hoverTimeoutRef.current) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [isOpen]);

  // Hover handlers with debounce delay so user can comfortably move cursor to the dropdown
  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 280);
  };

  const handleToggleClick = () => {
    if (hoverTimeoutRef.current) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsOpen(prev => !prev);
  };

  const handleSelectTheme = (newThemeId: string) => {
    if (newThemeId !== theme) {
      setTheme(newThemeId);
    } else {
      playThemeSound('click');
    }
    setIsOpen(false);
  };

  // Helper icons for superhero emblems
  const renderHeroIcon = (id: string, className: string = 'w-5 h-5') => {
    switch (id) {
      case 'spiderman':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 3.84 2.16 7.18 5.33 8.87-.04-.55-.07-1.16-.07-1.87 0-3.1 1.45-5.91 3.74-7.69C10.4 10.87 10 10.02 10 9c0-1.66 1.34-3 3-3s3 1.34 3 3c0 1.02-.4 1.87-1 2.31 2.29 1.78 3.74 4.59 3.74 7.69 0 .71-.03 1.32-.07 1.87C21.84 19.18 24 15.84 24 12c0-5.52-4.48-10-12-10zM7.5 12.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
          </svg>
        );
      case 'green-lantern':
        return (
          <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="4" x2="19" y2="4" strokeWidth="2.5" />
            <line x1="5" y1="20" x2="19" y2="20" strokeWidth="2.5" />
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
        );
      case 'black-panther':
        return (
          <svg
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Outer Panther Helmet / Mask Contour */}
            <path d="M4 4.5L6.5 7.5V11L4 14L8 20.5L12 22L16 20.5L20 14L17.5 11V7.5L20 4.5L16 5.5L12 3L8 5.5L4 4.5Z" fill="currentColor" fillOpacity="0.15" />
            {/* Slanted Sleek Panther Eyes */}
            <path d="M7.5 10.5L10 12L7.5 12.5Z" fill="currentColor" />
            <path d="M16.5 10.5L14 12L16.5 12.5Z" fill="currentColor" />
            {/* Vibranium Nose Ridge & Brow Accents */}
            <path d="M12 6V15" />
            <path d="M10 16L12 17.5L14 16" />
            <path d="M9 8.5L12 9.5L15 8.5" />
          </svg>
        );
      case 'batman-crimson':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 4.5L13.2 7.5L15 6.8C16.8 6.8 18.8 7.8 20.5 9.6C18.6 10.1 18.3 11.7 19.3 13.1C20.9 13.1 22.1 13.9 23 15.3C20.2 16.4 17 15.8 14.8 13.7C14 15.3 13 17.3 12 19.5C11 17.3 10 15.3 9.2 13.7C7 15.8 3.8 16.4 1 15.3C1.9 13.9 3.1 13.1 4.7 13.1C5.7 11.7 5.4 10.1 3.5 9.6C5.2 7.8 7.2 6.8 9 6.8L10.8 7.5L12 4.5Z" />
          </svg>
        );
      case 'ironman':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <polygon points="12 5 18 17 6 17" fill="currentColor" strokeWidth="1" />
            <circle cx="12" cy="12" r="2.5" fill="#38BDF8" stroke="#38BDF8" />
          </svg>
        );
      case 'flash':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13 2L3 14h7l-2 8 10-12h-7l2-8z" />
          </svg>
        );
      default:
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="8" />
          </svg>
        );
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative inline-block text-left"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Theme Icon Trigger Button */}
      <button
        type="button"
        id="theme-menu-button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={`Superhero Theme Selector. Current theme: ${currentThemeConfig.name}`}
        onClick={handleToggleClick}
        className={`group relative flex items-center gap-2 px-3 py-1.5 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
          isGotham
            ? 'rounded-lg bg-[#0A080B]/95 border border-[#38202A] text-[#F5F1F2] shadow-[0_0_18px_rgba(229,9,34,0.2)] hover:shadow-[0_0_24px_rgba(229,9,34,0.4)] hover:border-[#E50922] focus-visible:ring-[#E50922]'
            : isPanther
            ? 'rounded-full bg-[#0c0d14]/90 border-2 border-[#7B2CFF]/70 text-[#F5F5F5] shadow-[0_0_15px_rgba(123,44,255,0.35)] hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] hover:border-[#00E5FF] focus-visible:ring-[#00E5FF]'
            : isLantern
            ? 'rounded-full bg-[#05140d]/90 border-2 border-[#00FF66]/70 text-[#F5FFF8] shadow-[0_0_15px_rgba(0,255,102,0.3)] hover:shadow-[0_0_25px_rgba(0,255,102,0.6)] hover:border-[#00FF66] focus-visible:ring-[#00FF66]'
            : 'rounded-full bg-[#151735] border-2 border-black text-white shadow-[3px_3px_0px_0px_#FF375F] hover:shadow-[4px_4px_0px_0px_#FFDE00] hover:translate-x-[-1px] hover:translate-y-[-1px] focus-visible:ring-[#FFDE00]'
        } ${isOpen ? (isGotham ? 'ring-1 ring-[#E50922] border-[#E50922]' : isPanther ? 'ring-2 ring-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.6)]' : isLantern ? 'ring-2 ring-[#00FF66] shadow-[0_0_20px_rgba(0,255,102,0.7)]' : 'translate-x-[1px] translate-y-[1px] shadow-[1px_1px_0px_0px_#FF375F]') : ''}`}
      >
        {/* Dynamic Superhero Icon with background halo */}
        <span
          className={`relative flex items-center justify-center w-7 h-7 transition-transform duration-300 group-hover:scale-110 ${
            isGotham
              ? 'rounded-md bg-[#E50922]/15 text-[#E50922] border border-[#E50922]/50 shadow-[0_0_10px_rgba(229,9,34,0.35)]'
              : isPanther
              ? 'rounded-full bg-[#7B2CFF]/25 text-[#00E5FF] border border-[#7B2CFF]/60 shadow-[0_0_10px_rgba(123,44,255,0.5)]'
              : isLantern
              ? 'rounded-full bg-[#00FF66]/20 text-[#00FF66] shadow-[0_0_10px_rgba(0,255,102,0.5)]'
              : 'rounded-full bg-[#FF375F] text-black shadow-[1px_1px_0px_#000]'
          }`}
        >
          {renderHeroIcon(theme, 'w-4 h-4')}
        </span>

        {/* Hero Label & Universe Tag */}
        <div className="flex flex-col text-left leading-tight hidden sm:flex whitespace-nowrap">
          <span
            className={`text-xs font-bold uppercase tracking-wider ${
              isGotham
                ? 'font-gotham-display text-sm tracking-[0.14em] text-[#F5F1F2]'
                : isPanther
                ? 'font-orbitron text-[#00E5FF]'
                : isLantern
                ? 'font-orbitron text-[#00FF66]'
                : 'font-comic text-[#FFDE00] text-sm tracking-wide'
            }`}
          >
            {currentThemeConfig.name}
          </span>
          <span
            className={`text-[9px] uppercase tracking-widest ${
              isGotham
                ? 'font-gotham-body text-[#E50922] font-semibold'
                : isPanther
                ? 'font-rajdhani text-[#A9B3C1]'
                : isLantern
                ? 'font-rajdhani text-[#7CFFB2]/80'
                : 'font-mono text-gray-300'
            }`}
          >
            {isGotham ? currentThemeConfig.universeTag : `${currentThemeConfig.universe} Universe`}
          </span>
        </div>

        {/* Dropdown Indicator Chevron */}
        <svg
          className={`w-3.5 h-3.5 ml-0.5 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : 'rotate-0'
          } ${isGotham ? 'text-[#E50922]' : isPanther ? 'text-[#00E5FF]' : isLantern ? 'text-[#00FF66]' : 'text-[#FFDE00]'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>

        {/* Glowing live construct ripple for Lantern / Vibranium pulse for Panther */}
        {isLantern && (
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF66] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00FF66]"></span>
          </span>
        )}
        {isPanther && (
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7B2CFF]"></span>
          </span>
        )}
      </button>

      {/* Available Themes Dropdown Panel */}
      <div
        role="menu"
        aria-orientation="vertical"
        aria-labelledby="theme-menu-button"
        className={`absolute right-0 top-full mt-3 w-80 sm:w-96 rounded-2xl z-50 transition-all duration-300 origin-top-right overflow-hidden ${
          isOpen
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
        } ${
          isGotham
            ? 'bg-[#050507]/95 backdrop-blur-xl border border-[#38202A] shadow-[0_14px_45px_rgba(0,0,0,0.92)] text-[#F5F1F2]'
            : isPanther
            ? 'bg-[#08090D]/95 backdrop-blur-xl border-2 border-[#7B2CFF]/70 shadow-[0_10px_35px_rgba(123,44,255,0.3)] text-[#F5F5F5]'
            : isLantern
            ? 'bg-[#050D0A]/95 backdrop-blur-xl border-2 border-[#00FF66]/70 shadow-[0_10px_35px_rgba(0,255,102,0.25)] text-[#F5FFF8]'
            : 'bg-[#101228]/95 backdrop-blur-xl border-4 border-black shadow-[6px_6px_0px_0px_#FF375F] text-white'
        }`}
      >
        {/* Dropdown Header */}
        <div
          className={`px-4 py-3 border-b flex items-center justify-between ${
            isGotham
              ? 'border-[#38202A] bg-[#0A080B]/90'
              : isPanther
              ? 'border-[#7B2CFF]/30 bg-[#0c0d14]/70'
              : isLantern
              ? 'border-[#00FF66]/30 bg-[#05140d]/70'
              : 'border-white/10 bg-black/40'
          }`}
        >
          <div className="flex items-center gap-2">
            <span
              className={`p-1.5 rounded-lg ${
                isGotham
                  ? 'bg-[#E50922]/15 text-[#E50922]'
                  : isPanther
                  ? 'bg-[#7B2CFF]/20 text-[#00E5FF]'
                  : isLantern
                  ? 'bg-[#00FF66]/20 text-[#00FF66]'
                  : 'bg-[#FF375F]/20 text-[#FF375F]'
              }`}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </span>
            <div>
              <h3
                className={`text-xs font-black uppercase tracking-wider ${
                  isGotham
                    ? 'font-gotham-display text-sm tracking-[0.14em] text-[#F5F1F2]'
                    : isPanther
                    ? 'font-orbitron text-[#00E5FF]'
                    : isLantern
                    ? 'font-orbitron text-[#00FF66]'
                    : 'font-comic text-lg text-white'
                }`}
              >
                Superhero Multiverse
              </h3>
              <p
                className={`text-[10px] ${
                  isGotham
                    ? 'font-gotham-body text-[#A7A0A4]'
                    : isPanther
                    ? 'font-rajdhani text-[#A9B3C1]'
                    : isLantern
                    ? 'font-rajdhani text-[#7CFFB2]/70'
                    : 'font-mono text-gray-400'
                }`}
              >
                Hover or click to switch dimension
              </p>
            </div>
          </div>

          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
              isGotham
                ? 'bg-[#E50922]/15 text-[#FF5267] border border-[#E50922]/40'
                : isPanther
                ? 'bg-[#7B2CFF]/20 text-[#00E5FF] border border-[#7B2CFF]/40'
                : isLantern
                ? 'bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/40'
                : 'bg-[#FFDE00] text-black font-comic'
            }`}
          >
            {activeThemes.length} Active
          </span>
        </div>

        {/* Section: Available Superhero Themes */}
        <div className="p-3 space-y-2 max-h-[68vh] overflow-y-auto">
          <div
            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 ${
              isGotham
                ? 'font-gotham-body text-[#A7A0A4]'
                : isPanther
                ? 'font-rajdhani text-[#00E5FF]/80'
                : isLantern
                ? 'font-rajdhani text-[#7CFFB2]/80'
                : 'font-mono text-gray-400'
            }`}
          >
            Equippable Themes
          </div>

          {activeThemes.map((themeOption: SuperheroThemeConfig) => {
            const isSelected = theme === themeOption.id;
            return (
              <button
                key={themeOption.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => handleSelectTheme(themeOption.id)}
                className={`w-full group/card flex items-start gap-3 p-3 rounded-xl transition-all duration-200 cursor-pointer text-left border relative overflow-hidden ${
                  isSelected
                    ? themeOption.id === 'batman-crimson'
                      ? 'bg-[#E50922]/15 border-[#E50922] shadow-[0_0_18px_rgba(229,9,34,0.3)]'
                      : isPanther
                      ? 'bg-[#7B2CFF]/20 border-[#7B2CFF] shadow-[0_0_15px_rgba(123,44,255,0.35)]'
                      : isLantern
                      ? 'bg-[#00FF66]/15 border-[#00FF66] shadow-[0_0_15px_rgba(0,255,102,0.3)]'
                      : 'bg-[#FF375F]/20 border-[#FF375F] shadow-[3px_3px_0px_#000]'
                    : isGotham
                    ? 'bg-[#100D12]/80 border-[#38202A] hover:border-[#E50922]/70 hover:bg-[#171116]'
                    : isPanther
                    ? 'bg-[#0c0d14]/50 border-[#7B2CFF]/20 hover:border-[#7B2CFF]/60 hover:bg-[#7B2CFF]/10'
                    : isLantern
                    ? 'bg-[#05140d]/40 border-[#00FF66]/20 hover:border-[#00FF66]/60 hover:bg-[#00FF66]/10'
                    : 'bg-black/20 border-white/10 hover:border-white/30 hover:bg-white/5'
                }`}
              >
                {/* Active Indicator Bar */}
                {isSelected && (
                  <span
                    className={`absolute top-0 left-0 bottom-0 w-1 ${
                      themeOption.id === 'batman-crimson'
                        ? 'bg-[#E50922]'
                        : themeOption.id === 'black-panther'
                        ? 'bg-[#7B2CFF]'
                        : themeOption.id === 'green-lantern'
                        ? 'bg-[#00FF66]'
                        : 'bg-[#FF375F]'
                    }`}
                  />
                )}

                {/* Theme Hero Badge Icon */}
                <div
                  className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover/card:scale-110 ${
                    themeOption.id === 'batman-crimson'
                      ? 'bg-[#E50922]/20 text-[#E50922] border border-[#E50922]/60 shadow-[0_0_12px_rgba(229,9,34,0.4)]'
                      : themeOption.id === 'black-panther'
                      ? 'bg-[#7B2CFF]/25 text-[#00E5FF] border border-[#7B2CFF]/60 shadow-[0_0_10px_rgba(123,44,255,0.4)]'
                      : themeOption.id === 'spiderman'
                      ? 'bg-[#FF375F] text-black shadow-[2px_2px_0px_#000]'
                      : 'bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/60 shadow-[0_0_10px_rgba(0,255,102,0.4)]'
                  }`}
                >
                  {renderHeroIcon(themeOption.id, 'w-5 h-5')}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-sm font-bold tracking-wide ${
                        themeOption.id === 'batman-crimson'
                          ? 'font-gotham-display text-base tracking-[0.12em]'
                          : isPanther || isLantern
                          ? 'font-orbitron'
                          : 'font-comic text-base tracking-wider'
                      } ${
                        isSelected
                          ? themeOption.id === 'batman-crimson'
                            ? 'text-[#FF5267]'
                            : isPanther
                            ? 'text-[#00E5FF]'
                            : isLantern
                            ? 'text-[#00FF66]'
                            : 'text-[#FFDE00]'
                          : 'text-white'
                      }`}
                    >
                      {themeOption.name}
                    </span>

                    {/* Universe & Active Badge */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`text-[9px] font-semibold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                          themeOption.id === 'batman-crimson'
                            ? 'bg-[#76000F]/60 text-[#F5F1F2] border border-[#E50922]/40'
                            : themeOption.universe === 'Marvel'
                            ? 'bg-red-900/60 text-red-200 border border-red-500/40'
                            : 'bg-blue-900/60 text-blue-200 border border-blue-500/40'
                        }`}
                      >
                        {themeOption.universe}
                      </span>
                      {isSelected && (
                        <span
                          className={`flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                            themeOption.id === 'batman-crimson'
                              ? 'bg-[#E50922] text-[#F5F1F2] shadow-[0_0_10px_rgba(229,9,34,0.6)]'
                              : themeOption.id === 'black-panther'
                              ? 'bg-[#7B2CFF] text-white shadow-[0_0_8px_rgba(123,44,255,0.6)]'
                              : isLantern
                              ? 'bg-[#00FF66] text-[#050D0A]'
                              : 'bg-[#FF375F] text-white shadow-[1px_1px_0px_#000]'
                          }`}
                        >
                          <svg className="w-2.5 h-2.5" viewBox="0 0 20 20" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Active
                        </span>
                      )}
                    </div>
                  </div>

                  <p
                    className={`text-[11px] mt-0.5 line-clamp-1 italic ${
                      isGotham
                        ? 'font-gotham-body text-[#A7A0A4]'
                        : isPanther
                        ? 'font-rajdhani text-[#A9B3C1]'
                        : isLantern
                        ? 'font-rajdhani text-[#7CFFB2]/70'
                        : 'font-mono text-gray-300'
                    }`}
                  >
                    "{themeOption.tagline}"
                  </p>

                  {/* Color Swatch Dots */}
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="text-[9px] uppercase tracking-wider text-gray-400 font-mono">
                      Colors:
                    </span>
                    <span
                      className="w-3 h-3 rounded-full border border-black/40"
                      style={{ backgroundColor: themeOption.primaryColor }}
                      title={`Primary: ${themeOption.primaryColor}`}
                    />
                    <span
                      className="w-3 h-3 rounded-full border border-black/40"
                      style={{ backgroundColor: themeOption.accentColor }}
                      title={`Accent: ${themeOption.accentColor}`}
                    />
                    <span
                      className="w-3 h-3 rounded-full border border-black/40"
                      style={{ backgroundColor: themeOption.glowColor }}
                      title={`Glow: ${themeOption.glowColor}`}
                    />
                    <span
                      className={`ml-auto text-[10px] font-mono ${
                        isSelected
                          ? isGotham
                            ? 'text-[#FF5267]'
                            : isPanther
                            ? 'text-[#00E5FF]'
                            : isLantern
                            ? 'text-[#00FF66]'
                            : 'text-[#FFDE00]'
                          : 'text-gray-400 group-hover/card:text-white'
                      }`}
                    >
                      {isSelected ? '● Equipped' : 'Click to equip →'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Section: Future Superhero Themes (Extensible Multiverse) */}
        <div
          className={`p-3 border-t ${
            isGotham
              ? 'border-[#38202A] bg-[#0A080B]/90'
              : isPanther
              ? 'border-[#7B2CFF]/20 bg-[#0c0d14]/40'
              : isLantern
              ? 'border-[#00FF66]/20 bg-[#05140d]/40'
              : 'border-white/10 bg-black/30'
          }`}
        >
          <div className="flex items-center justify-between mb-2 px-1">
            <span
              className={`text-[10px] font-bold uppercase tracking-wider ${
                isGotham
                  ? 'font-gotham-body text-[#A7A0A4]'
                  : isPanther
                  ? 'font-rajdhani text-[#00E5FF]/80'
                  : isLantern
                  ? 'font-rajdhani text-[#7CFFB2]/80'
                  : 'font-mono text-gray-400'
              }`}
            >
              Multiverse Incoming
            </span>
            <span className="text-[9px] font-mono text-gray-400">
              Future Theme Slots
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {upcomingThemes.map((upcoming: SuperheroThemeConfig) => (
              <div
                key={upcoming.id}
                title={`${upcoming.name} theme coming soon! Extensible theme slot.`}
                className={`p-2 rounded-xl border flex flex-col items-center text-center transition-all opacity-70 hover:opacity-100 ${
                  isGotham
                    ? 'bg-[#100D12] border-[#38202A] hover:border-[#E50922]/50'
                    : isPanther
                    ? 'bg-[#08090D]/70 border-[#7B2CFF]/20 hover:border-[#7B2CFF]/50 hover:shadow-[0_0_10px_rgba(123,44,255,0.25)]'
                    : isLantern
                    ? 'bg-[#050D0A]/70 border-[#00FF66]/20 hover:border-[#00FF66]/50 hover:shadow-[0_0_10px_rgba(0,255,102,0.2)]'
                    : 'bg-black/30 border-white/10 hover:border-white/30'
                }`}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center mb-1 text-gray-300"
                  style={{
                    backgroundColor: `${upcoming.primaryColor}22`,
                    color: upcoming.primaryColor,
                  }}
                >
                  {renderHeroIcon(upcoming.id, 'w-4 h-4')}
                </div>
                <span
                  className={`text-[11px] font-bold leading-tight ${
                    isGotham
                      ? 'font-gotham-display tracking-wider'
                      : isPanther
                      ? 'font-orbitron'
                      : isLantern
                      ? 'font-orbitron'
                      : 'font-comic text-xs'
                  }`}
                >
                  {upcoming.name}
                </span>
                <span className="text-[8px] font-mono uppercase text-gray-400 mt-0.5">
                  Soon
                </span>
              </div>
            ))}
          </div>

          {/* Quick info footer */}
          <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-400 font-mono">
            <span>Theme Registry</span>
            <span className="text-[9px] text-gray-500">Persists in storage</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeSwitcher;
