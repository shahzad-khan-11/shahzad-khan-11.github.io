import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, Eye, Layers, Sparkles } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { achievements, getCertificateById } from '../data/portfolioData.js';

function MetallicTrophy() {
  return (
    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="trophyGold" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E8C8" />
          <stop offset="45%" stopColor="#D4B47B" />
          <stop offset="100%" stopColor="#9A7638" />
        </linearGradient>
        <linearGradient id="trophySilver" x1="20" y1="42" x2="44" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>
      <path
        d="M18 12H46V27C46 34.73 39.73 41 32 41C24.27 41 18 34.73 18 27V12Z"
        stroke="url(#trophyGold)"
        strokeWidth="2.8"
        fill="url(#trophyGold)"
        fillOpacity="0.18"
        strokeLinejoin="round"
      />
      <path
        d="M18 17H11C11 25.5 14 29 18.8 30.2M46 17H53C53 25.5 50 29 45.2 30.2"
        stroke="url(#trophyGold)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M32 41V50" stroke="url(#trophySilver)" strokeWidth="2.8" strokeLinecap="round" />
      <rect x="21" y="50" width="22" height="5" rx="2.5" fill="url(#trophySilver)" />
    </svg>
  );
}

export function Achievements() {
  const [activeCert, setActiveCert] = useState(null);

  const major = achievements.find((a) => a.tier === 'major');
  const milestone = achievements.find((a) => a.tier === 'milestone');
  const participations = achievements.filter((a) => a.tier === 'participant');

  const majorCert = major?.certificateId ? getCertificateById(major.certificateId) : null;

  return (
    <section
      id="achievements"
      data-cursor-label="AWARDS"
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1250px] px-4 sm:px-6">
        <SectionHeading
          title="Achievements & Hackathons"
          subtitle="Hackathon recognitions, advancing milestones, and participation across technical competitions."
        />

        {/* Top Highlight Row: 01 Major Semi-Finalist + 02 Glitch Phase 3 Milestone */}
        <div className="grid gap-6 lg:grid-cols-12">
          {major && (
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="glass-card gradient-border-animated gradient-border-gold relative flex flex-col justify-between overflow-hidden rounded-2xl border-[#D4B47B]/35 p-6 dark:border-[#D4B47B]/25 sm:p-7 lg:col-span-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#D4B47B]/18 blur-[72px]"
              />

              <div className="relative z-10 grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B47B]/40 bg-[#D4B47B]/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9B7432] dark:text-[#F5E8C8]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{major.badge}</span>
                    </span>
                    {major.date && (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-[#C5CDD9]">
                        <Calendar className="h-3.5 w-3.5 text-[#9B7432] dark:text-[#D4B47B]" aria-hidden="true" />
                        <span>{major.date}</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D4B47B]/35 bg-[#D4B47B]/12 shadow-inner">
                      <MetallicTrophy />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-[26px]">
                        {major.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-[#9B7432] dark:text-[#E5CFA0]">
                        {major.organization}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A8B3CF]">
                        {major.description}
                      </p>
                    </div>
                  </div>
                </div>

                {majorCert?.previewImage && (
                  <button
                    type="button"
                    onClick={() => setActiveCert(majorCert)}
                    data-cursor-action="ZOOM"
                    aria-label={`Preview ${major.title} certificate`}
                    className="group relative mx-auto aspect-[4/3] w-full max-w-[190px] overflow-hidden rounded-xl border border-[#D4B47B]/30 bg-[#050711]/80 p-1.5 shadow-lg transition hover:border-[#D4B47B]/70 sm:mx-0 sm:w-[175px]"
                  >
                    <img
                      src={majorCert.previewImage}
                      alt={`${major.title} certificate preview`}
                      loading="lazy"
                      className="h-full w-full rounded-lg object-contain transition duration-300 group-hover:scale-[1.04]"
                    />
                  </button>
                )}
              </div>

              {majorCert?.previewImage && (
                <div className="relative z-10 mt-5 flex items-center justify-between gap-3 border-t border-[#D4B47B]/20 pt-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#9B7432] dark:text-[#D4B47B]">
                    Major Achievement
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveCert(majorCert)}
                    data-cursor-action="VIEW"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4B47B]/40 bg-[#D4B47B]/15 px-3.5 py-2 text-xs font-semibold text-[#7A571F] transition hover:bg-[#D4B47B]/25 dark:text-[#F5E8C8]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>
                </div>
              )}
            </motion.article>
          )}

          {milestone && (
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="glass-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#8B5CF6]/35 p-6 dark:border-[#8B5CF6]/30 sm:p-7 lg:col-span-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#8B5CF6]/18 blur-[68px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#22D3EE]/12 blur-[60px]"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/40 bg-gradient-to-r from-[#8B5CF6]/20 to-[#22D3EE]/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6D28D9] dark:text-[#C4B5FD]">
                    <Layers className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
                    <span>{milestone.badge}</span>
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl">
                  {milestone.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#6D28D9] dark:text-[#67E8F9]">
                  {milestone.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#A8B3CF]">
                  {milestone.description}
                </p>
              </div>

              <div className="relative z-10 mt-5 border-t border-white/10 pt-3.5">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500 dark:text-[#8A96B3]">
                  Hackathon Milestone
                </span>
              </div>
            </motion.article>
          )}
        </div>

        {/* Participation Certificates Row (03–06) */}
        {participations.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-[#8A96B3]">
              Hackathon &amp; Competition Participation
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {participations.map((item, idx) => {
                const cert = item.certificateId ? getCertificateById(item.certificateId) : null;
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="glass-card gradient-border-hover flex flex-col justify-between rounded-2xl p-5 transition"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-slate-300/75 bg-slate-100/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-700 dark:border-white/12 dark:bg-white/[0.06] dark:text-[#CBD5E1]">
                          {item.badge}
                        </span>
                        <Award
                          className="h-4 w-4 shrink-0 text-slate-400 dark:text-[#8A96B3]"
                          aria-hidden="true"
                        />
                      </div>

                      <h4 className="mt-3.5 text-sm font-semibold leading-snug text-slate-900 dark:text-[#F8FAFC]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#A8B3CF]">
                        {item.organization}
                      </p>
                      {item.date && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-[#8A96B3]">
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          <span>{item.date}</span>
                        </p>
                      )}
                    </div>

                    {cert?.previewImage && (
                      <div className="mt-4 border-t border-slate-200/75 pt-3 dark:border-white/[0.07]">
                        <button
                          type="button"
                          onClick={() => setActiveCert(cert)}
                          data-cursor-action="VIEW"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigoX-600 transition hover:text-indigoX-500 dark:text-[#42D9FF] dark:hover:text-[#67E8F9]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </button>
                      </div>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
