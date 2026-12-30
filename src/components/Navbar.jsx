import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Download, Menu, Moon, Play, Sparkles, Sun, X } from 'lucide-react';
import { Logo } from './Logo.jsx';
import { useMotionPref } from '../context/MotionContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { moreNavLinks, personalInfo, primaryNavLinks } from '../data/portfolioData.js';

export function Navbar({ onOpenLanguages, onReplayIntro }) {
  const { theme, toggleTheme } = useTheme();
  const { motionEnabled, toggleMotion } = useMotionPref();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const moreRef = useRef(null);

  const allLinks = [...primaryNavLinks, ...moreNavLinks];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = primaryNavLinks
      .concat(moreNavLinks.filter((l) => l.id !== 'languages-anchor'))
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!targets.length) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.05 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!moreOpen) return undefined;
    const onClick = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  const isMoreActive = moreNavLinks.some((l) => l.id === activeSection);

  const handleMoreClick = (e, link) => {
    setMoreOpen(false);
    setMobileOpen(false);
    if (link.id === 'languages-anchor') {
      e.preventDefault();
      onOpenLanguages?.();
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.625rem,env(safe-area-inset-top))] sm:px-5 sm:pt-3">
      <nav
        aria-label="Primary navigation"
        className={`glass-navbar mx-auto flex items-center justify-between overflow-visible rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'h-[56px] max-w-[1180px] px-3.5 sm:h-[60px] sm:px-5'
            : 'h-[60px] max-w-[1250px] px-3.5 sm:h-[68px] sm:px-6'
        }`}
      >
        {/* Subtle top glossy liquid highlight line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-cyan-200/35"
        />

        {/* Left: Luxury SK Logo + Name */}
        <a
          href="#home"
          aria-label={`${personalInfo.name} — Home`}
          className="inline-flex shrink-0 items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigoX-400"
        >
          <Logo size={scrolled ? 34 : 38} showName />
        </a>

        {/* Center: Navigation Links + More Dropdown */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {primaryNavLinks.map((link) => {
            const active = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                data-cursor-action="GO TO"
                className={`relative rounded-xl px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'text-indigoX-600 dark:text-[#22D3EE]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-[#A8B3CF] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="liquidActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-indigoX-500/15 bg-indigoX-500/10 dark:border-white/10 dark:bg-white/[0.08]"
                  />
                )}
                {link.label}
              </a>
            );
          })}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[13px] font-medium transition-colors ${
                isMoreActive || moreOpen
                  ? 'text-indigoX-600 dark:text-[#22D3EE]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-[#A8B3CF] dark:hover:text-[#F8FAFC]'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card absolute right-0 mt-3 w-44 rounded-2xl p-1.5"
                >
                  {moreNavLinks.map((link) => (
                    <a
                      key={link.id}
                      role="menuitem"
                      href={link.href}
                      onClick={(e) => handleMoreClick(e, link)}
                      className={`block rounded-xl px-3 py-2 text-[13px] font-medium transition ${
                        activeSection === link.id
                          ? 'bg-indigoX-500/10 text-indigoX-600 dark:bg-white/[0.08] dark:text-[#22D3EE]'
                          : 'text-slate-700 hover:bg-slate-100/80 dark:text-[#A8B3CF] dark:hover:bg-white/[0.06] dark:hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="my-1 border-t border-slate-200/70 dark:border-white/[0.08]" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMoreOpen(false);
                      onReplayIntro?.();
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-[13px] font-medium text-slate-700 transition hover:bg-slate-100/80 dark:text-[#A8B3CF] dark:hover:bg-white/[0.06] dark:hover:text-[#42D9FF]"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Replay Intro</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Motion Toggle + Animated Theme Toggle + Resume Download */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleMotion}
            aria-label={motionEnabled ? 'Reduce motion' : 'Enable motion'}
            title={motionEnabled ? 'Motion: On (click to reduce)' : 'Motion: Reduced (click to enable)'}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
              motionEnabled
                ? 'border-[#42D9FF]/35 bg-[#42D9FF]/10 text-[#0284C7] dark:text-[#42D9FF]'
                : 'border-slate-300/70 bg-white/55 text-slate-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-500'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            data-cursor-action="SWITCH"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-white/55 text-slate-700 transition hover:border-indigoX-500/40 hover:text-indigoX-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#A8B3CF] dark:hover:border-[#22D3EE]/45 dark:hover:text-[#22D3EE]"
          >
            <motion.span
              key={theme}
              initial={{ rotate: -70, opacity: 0, scale: 0.65 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.span>
          </button>

          <a
            href={personalInfo.resume.fileUrl}
            download={personalInfo.resume.fileName}
            data-cursor-action="DOWNLOAD ↓"
            className="btn-primary !rounded-xl !px-3.5 !py-2 !text-[13px]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-white/55 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
          >
            <motion.span
              key={theme}
              initial={{ rotate: -60, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="inline-flex"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-white/55 text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card mx-auto mt-2.5 max-w-[1250px] rounded-2xl p-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {allLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.025, duration: 0.2 }}
                  onClick={(e) => handleMoreClick(e, link)}
                  className={`min-w-0 truncate rounded-xl px-2.5 py-2 text-[13px] font-medium transition sm:px-3 sm:text-sm ${
                    activeSection === link.id
                      ? 'bg-indigoX-500/10 text-indigoX-600 dark:bg-white/[0.08] dark:text-[#22D3EE]'
                      : 'text-slate-700 hover:bg-slate-100/70 dark:text-[#A8B3CF] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro?.();
                }}
                className="btn-secondary flex-1 !py-2.5 !text-xs"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Intro</span>
              </button>
              <button
                type="button"
                onClick={toggleMotion}
                className="btn-secondary flex-1 !py-2.5 !text-xs"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{motionEnabled ? 'Motion On' : 'Motion Off'}</span>
              </button>
            </div>
            <a
              href={personalInfo.resume.fileUrl}
              download={personalInfo.resume.fileName}
              data-cursor-action="DOWNLOAD ↓"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-2.5 w-full"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
