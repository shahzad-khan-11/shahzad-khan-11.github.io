import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import { Logo } from '../components/Logo.jsx';
import { Magnetic } from '../components/MagneticButton.jsx';
import { SocialIcon, isConfiguredSocial } from '../components/SocialIcon.jsx';
import { useMotionPref } from '../context/MotionContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { personalInfo, socialLinks } from '../data/portfolioData.js';

const HeroHoloSphere = lazy(() =>
  import('../components/HeroHoloSphere.jsx').then((m) => ({
    default: m.HeroHoloSphere,
  }))
);

export function Hero({ profileAvailable }) {
  const { theme } = useTheme();
  const { motionEnabled } = useMotionPref();
  const prefersReduced = useReducedMotion();
  const [interestIndex, setInterestIndex] = useState(0);

  // Subtle portrait depth parallax (motion values -> zero React re-renders)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const depthX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const depthY = useSpring(rawY, { stiffness: 120, damping: 24 });

  // Subtle whole-heading 3D tilt (strictly capped at max ±3 deg)
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const headingTiltX = useSpring(rawTiltX, { stiffness: 150, damping: 22 });
  const headingTiltY = useSpring(rawTiltY, { stiffness: 150, damping: 22 });

  const configuredSocials = socialLinks.filter(isConfiguredSocial);

  useEffect(() => {
    if (prefersReduced || !motionEnabled) return undefined;
    const timer = window.setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % personalInfo.interests.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReduced, motionEnabled]);

  const onMove = (e) => {
    if (prefersReduced || !motionEnabled || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 6);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 3.5);
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const onHeadingMove = (e) => {
    if (prefersReduced || !motionEnabled || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 6); // -3deg .. +3deg
    rawTiltX.set(-ny * 6); // -3deg .. +3deg
  };

  const onHeadingLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const canAnimate = !prefersReduced && motionEnabled;

  return (
    <section
      id="home"
      data-cursor-label="HOME"
      className="relative flex items-center pb-14 pt-24 sm:pb-16 sm:pt-28 lg:min-h-[88vh] lg:pb-16 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-[1250px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8">
        {/* LEFT CONTENT */}
        <motion.div
          initial={canAnimate ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 min-w-0"
        >
          {/* Availability & Achievement Badges */}
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-3 py-1 text-xs font-medium text-emerald-700 backdrop-blur-md dark:border-emerald-400/20 dark:bg-emerald-400/[0.06] dark:text-emerald-300">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              {personalInfo.availability}
            </span>

            <a
              href="#achievements"
              data-cursor-action="AWARDS"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/70 bg-white/75 px-3 py-1 text-xs font-medium text-slate-700 backdrop-blur-md transition hover:border-indigoX-500/45 hover:text-indigoX-600 dark:border-white/[0.1] dark:bg-[#0D111C]/80 dark:text-[#CBD5E1] dark:hover:border-[#38BDF8]/40 dark:hover:text-[#F8FAFC]"
            >
              <Award className="h-3.5 w-3.5 text-indigoX-500 dark:text-[#38BDF8]" aria-hidden="true" />
              <span>{personalInfo.hackathonBadge}</span>
            </a>
          </div>

          <p className="text-sm font-medium tracking-wide text-slate-600 dark:text-[#94A3B8] sm:text-[15px]">
            Hello, I&apos;m
          </p>

          {/* Premium HTML & CSS Sora Heading — pearl white "Shahzad" + animated gradient "Khan" + 7s sheen + whole-heading max ±3° 3D tilt */}
          <div
            onMouseMove={onHeadingMove}
            onMouseLeave={onHeadingLeave}
            style={{ perspective: '900px' }}
            className="mt-1.5 w-fit max-w-full"
          >
            <motion.h1
              style={{
                rotateX: headingTiltX,
                rotateY: headingTiltY,
                transformStyle: 'preserve-3d',
              }}
              className="font-hero type-hero-name hero-name-sheen inline-flex flex-wrap items-baseline gap-x-[0.26em] font-bold sm:flex-nowrap"
            >
              <motion.span
                initial={canAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: canAnimate ? 0.1 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="hero-shahzad-depth inline-block whitespace-nowrap text-slate-900 dark:text-[#F4F6FB]"
              >
                Shahzad
              </motion.span>
              <motion.span
                initial={canAnimate ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: canAnimate ? 0.24 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="hero-khan-gradient inline-block whitespace-nowrap"
              >
                Khan
              </motion.span>
            </motion.h1>
          </div>

          {/* Professional Title */}
          <p className="mt-2.5 font-display text-lg font-medium tracking-[-0.015em] text-slate-800 dark:text-[#DCE3F0] sm:text-xl lg:text-[23px]">
            {personalInfo.title}
          </p>

          {/* Animated Focus Text (generous line-height prevents descender clipping & zero layout shift) */}
          <div className="mt-2.5 flex min-h-[2rem] min-w-0 max-w-full items-center gap-2 text-sm leading-normal text-slate-500 dark:text-[#8E99AD] sm:text-[15px]">
            <span className="shrink-0">Focus:</span>
            <span className="relative inline-grid min-w-0 flex-1 items-center overflow-hidden py-0.5 font-medium text-indigoX-600 dark:text-[#38BDF8]">
              {/* Invisible width-stabilizing placeholder prevents shifting */}
              <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap">
                AI-Powered Applications
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalInfo.interests[interestIndex]}
                  initial={canAnimate ? { opacity: 0, y: 6 } : { opacity: 1, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={canAnimate ? { opacity: 0, y: -6 } : { opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="col-start-1 row-start-1 truncate whitespace-nowrap leading-6"
                >
                  {personalInfo.interests[interestIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <p className="type-body mt-4 max-w-[530px] text-slate-600 dark:text-[#B0B8C8]">
            {personalInfo.heroIntro}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                data-cursor-action="VIEW"
                className="btn-primary group transition-all duration-200"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" data-cursor-action="CONTACT" className="btn-secondary">
                <span>Let&apos;s Connect</span>
              </a>
            </Magnetic>
          </div>

          {/* Social Links */}
          {configuredSocials.length > 0 && (
            <div className="mt-7 flex items-center gap-2.5">
              {configuredSocials.map((item) => {
                const isExternal = item.url.startsWith('http');
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    data-cursor-action={
                      item.id === 'github'
                        ? 'GITHUB'
                        : item.id === 'linkedin'
                        ? 'LINKEDIN'
                        : item.id === 'fiverr'
                        ? 'FIVERR'
                        : 'EMAIL'
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/70 bg-white/75 text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigoX-500/45 hover:text-indigoX-600 hover:shadow-[0_6px_18px_-8px_rgba(99,102,241,0.5)] dark:border-white/[0.09] dark:bg-[#0D111C]/75 dark:text-[#B0B8C8] dark:hover:border-[#38BDF8]/45 dark:hover:text-[#F8FAFC] dark:hover:shadow-[0_6px_18px_-8px_rgba(56,189,248,0.4)]"
                  >
                    <SocialIcon id={item.id} className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* RIGHT COMPOSITION: Holographic Particle Sphere strictly BEHIND unchanged portrait */}
        <motion.div
          initial={canAnimate ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="relative mx-auto flex h-[310px] w-full max-w-[310px] items-end justify-center sm:h-[380px] sm:max-w-[380px] lg:h-[470px] lg:max-w-[470px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(56,189,248,0.14),rgba(99,102,241,0.14)_44%,transparent_74%)] blur-2xl dark:bg-[radial-gradient(circle_at_50%_46%,rgba(56,189,248,0.18),rgba(99,102,241,0.18)_42%,rgba(124,58,237,0.08)_60%,transparent_76%)]"
          />

          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
            <Suspense fallback={null}>
              <HeroHoloSphere theme={theme} motionEnabled={motionEnabled} />
            </Suspense>
          </div>

          <div className="relative z-10 flex h-[270px] w-[216px] items-end justify-center sm:h-[345px] sm:w-[276px] lg:h-[435px] lg:w-[348px]">
            {profileAvailable ? (
              <motion.img
                src={personalInfo.profileImage}
                alt={personalInfo.profileImageAlt}
                width="1127"
                height="1396"
                loading="eager"
                decoding="async"
                style={{
                  x: depthX,
                  y: depthY,
                  filter:
                    theme === 'dark'
                      ? 'drop-shadow(0 0 18px rgba(56, 189, 248, 0.2)) drop-shadow(0 18px 34px rgba(3, 5, 8, 0.65))'
                      : 'drop-shadow(0 14px 26px rgba(15, 23, 42, 0.18))',
                }}
                className="portrait-fade-bottom relative z-10 h-full w-full select-none object-contain object-bottom"
              />
            ) : (
              <Logo size={120} />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
