import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Logo } from '../components/Logo.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { aboutContent, personalInfo } from '../data/portfolioData.js';

export function About({ aboutAvailable, extrasOpen, setExtrasOpen }) {
  const isControlled = typeof extrasOpen === 'boolean';
  const [localOpen, setLocalOpen] = useState(false);
  const open = isControlled ? extrasOpen : localOpen;
  const toggle = () => {
    if (isControlled && setExtrasOpen) setExtrasOpen((v) => !v);
    else setLocalOpen((v) => !v);
  };

  return (
    <section id="about" data-cursor-label="ABOUT" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <SectionHeading title={aboutContent.heading} />

        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-10">
          {/* Compact Portrait Frame (max 280px desktop, 235px tablet, 190px mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[190px] min-w-0 sm:max-w-[235px] md:col-span-4 md:mx-0 md:max-w-[260px] lg:max-w-[280px]"
          >
            <div className="glass-card gradient-border-animated relative flex aspect-[4/5] w-full items-end justify-center overflow-hidden rounded-2xl border border-slate-300/60 bg-gradient-to-b from-[#0F172A]/90 via-[#0B1120]/90 to-[#050711]/95 shadow-xl transition-transform duration-300 hover:[transform:perspective(800px)_rotateY(3deg)_rotateX(2deg)] dark:border-white/10">
              {/* Subtle internal ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#5271FF]/24 blur-[56px]"
              />
              {aboutAvailable ? (
                <img
                  src={personalInfo.aboutImage}
                  alt={personalInfo.aboutImageAlt}
                  width="1122"
                  height="1402"
                  loading="lazy"
                  decoding="async"
                  className="portrait-fade-bottom relative z-10 h-full w-full select-none object-contain object-bottom px-2 pt-3"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Logo size={76} />
                </div>
              )}
            </div>
          </motion.div>

          {/* Biography + Compact Personal Details + Expandable Languages & Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 md:col-span-8"
          >
            <div className="type-body space-y-4 text-slate-700 dark:text-[#B4C0DB]">
              {aboutContent.paragraphs.map((text, idx) => (
                <p key={idx} className="leading-[1.75]">
                  {text}
                </p>
              ))}
            </div>

            {/* Compact Personal Details Grid (stacks cleanly on narrow mobile screens) */}
            <dl className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3 border-y border-slate-200/80 py-5 dark:border-white/[0.08] sm:grid-cols-2">
              {aboutContent.details.map((row) => (
                <div
                  key={row.label}
                  className="flex min-w-0 flex-col gap-0.5 py-0.5 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                >
                  <dt className="shrink-0 text-xs font-medium text-slate-500 dark:text-[#8A96B3] sm:text-sm sm:font-normal">
                    {row.label}
                  </dt>
                  <dd className="min-w-0 break-words font-medium text-slate-900 dark:text-[#F8FAFC] sm:text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Compact Expandable Languages & Soft Skills */}
            <div id="languages-anchor" className="mt-5 scroll-mt-24">
              <button
                type="button"
                onClick={toggle}
                aria-expanded={open}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300/70 bg-white/60 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-indigoX-500/40 hover:text-indigoX-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-[#CBD5E1] dark:hover:border-skyX-400/40 dark:hover:text-skyX-300"
              >
                <span>Languages &amp; Soft Skills</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    open ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 grid gap-6 rounded-2xl border border-slate-200/80 bg-white/60 p-5 dark:border-white/[0.08] dark:bg-[#0B1120]/60 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                          Languages
                        </h3>
                        <ul className="mt-2.5 space-y-1.5 text-sm">
                          {aboutContent.languages.map((lang) => (
                            <li
                              key={lang.name}
                              className="flex items-center justify-between text-slate-800 dark:text-[#F8FAFC]"
                            >
                              <span>{lang.name}</span>
                              <span className="text-xs text-slate-500 dark:text-[#A8B3CF]">
                                {lang.level}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                          Soft Skills
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {aboutContent.softSkills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-slate-200/80 bg-white/75 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#CBD5E1]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
