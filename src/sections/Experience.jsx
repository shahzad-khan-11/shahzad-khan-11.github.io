import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, Calendar, Eye, MapPin } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { getCertificateById, internships } from '../data/portfolioData.js';

export function Experience() {
  const [activeCert, setActiveCert] = useState(null);
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 68%'],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      data-cursor-label="EXPERIENCE"
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1250px] px-4 sm:px-6">
        <SectionHeading
          title="Experience & Internships"
          subtitle="Structured training-cum-internship programs completed alongside my undergraduate studies."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          {/* Background vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-[15px] top-3 w-px bg-slate-300/75 dark:bg-white/10 sm:left-[19px]"
          />
          {/* Scroll-linked animated gradient rail */}
          <motion.div
            style={{ scaleY: railScale }}
            aria-hidden="true"
            className="absolute bottom-3 left-[15px] top-3 w-[2px] origin-top bg-gradient-to-b from-indigoX-500 via-[#42D9FF] to-[#8B5CF6] sm:left-[19px]"
          />

          <div className="space-y-6 sm:space-y-8">
            {internships.map((item, idx) => {
              const cert = item.certificateId ? getCertificateById(item.certificateId) : null;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-11 sm:pl-14"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-6 z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-[#F7F9FC] bg-indigoX-500 shadow-[0_0_14px_rgba(82,113,255,0.75)] dark:border-[#050711] dark:bg-[#42D9FF] dark:shadow-[0_0_14px_rgba(66,217,255,0.7)] sm:left-[11px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>

                  <div className="glass-card gradient-border-hover group relative overflow-hidden rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-0.5 sm:p-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-indigoX-500/10 blur-[60px] transition-opacity duration-300 group-hover:opacity-100 dark:bg-[#42D9FF]/10"
                    />

                    <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigoX-500/25 bg-indigoX-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigoX-700 dark:border-[#42D9FF]/25 dark:bg-[#42D9FF]/10 dark:text-[#42D9FF]">
                            <Briefcase className="h-3 w-3" aria-hidden="true" />
                            <span>{item.type}</span>
                          </span>
                          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                            {item.status}
                          </span>
                          {item.grade && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#D4B47B]/35 bg-[#D4B47B]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#9B7432] dark:text-[#F5E8C8]">
                              <Award className="h-3 w-3" aria-hidden="true" />
                              <span>{item.grade}</span>
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-xl">
                          {item.title}
                        </h3>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-[#A8B3CF] sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-indigoX-500 dark:text-[#42D9FF]" aria-hidden="true" />
                            <span>{item.organization}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-[#8A96B3]" aria-hidden="true" />
                            <span>{item.duration}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="relative z-10 mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-[#A8B3CF]">
                      {item.description}
                    </p>

                    {cert?.previewImage && (
                      <div className="relative z-10 mt-4 flex flex-wrap items-center gap-3 border-t border-slate-200/75 pt-4 dark:border-white/[0.08]">
                        <button
                          type="button"
                          onClick={() => setActiveCert(cert)}
                          data-cursor-action="VIEW"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-indigoX-500/30 bg-indigoX-500/10 px-3.5 py-2 text-xs font-semibold text-indigoX-700 transition hover:bg-indigoX-500/20 dark:border-[#42D9FF]/30 dark:bg-[#42D9FF]/10 dark:text-[#42D9FF] dark:hover:bg-[#42D9FF]/20"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </button>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
