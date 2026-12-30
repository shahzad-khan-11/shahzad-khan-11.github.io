import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Eye } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { education, getCertificateById } from '../data/portfolioData.js';

export function Education() {
  const [activeCert, setActiveCert] = useState(null);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" data-cursor-label="EDUCATION" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-6">
        <SectionHeading title="Education" />

        {/* Alternating desktop timeline / single column mobile */}
        <div ref={ref} className="relative">
          {/* Center rail on md+, left rail on mobile */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-slate-300/70 dark:bg-white/10 md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            style={{ scaleY: lineScale }}
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] origin-top bg-gradient-to-b from-indigoX-500 via-violetX-500 to-skyX-400 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-6 md:space-y-8">
            {education.map((item, idx) => {
              const isRight = idx % 2 === 1;
              const cert = item.certificateId ? getCertificateById(item.certificateId) : null;
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
                >
                  {/* Node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[5px] top-5 z-10 h-3.5 w-3.5 rounded-full border-2 border-[#F7F9FC] dark:border-[#030712] md:left-1/2 md:-translate-x-1/2 ${
                      item.status === 'Pursuing'
                        ? 'bg-indigoX-500 shadow-[0_0_12px_rgba(99,102,241,0.75)] dark:bg-[#22D3EE] dark:shadow-[0_0_12px_rgba(34,211,238,0.75)]'
                        : 'bg-slate-400 dark:bg-slate-600'
                    }`}
                  />

                  {/* Spacer on desktop for alternating sides */}
                  {isRight && <div className="hidden md:block" />}

                  <motion.article
                    initial={{ opacity: 0, x: isRight ? 18 : -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.04 }}
                    className={`pl-9 md:pl-0 ${isRight ? 'md:pl-4' : 'md:pr-4'}`}
                  >
                    <div className="glass-card gradient-border-hover rounded-2xl px-5 py-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-slate-900 dark:text-[#F8FAFC]">
                            {item.degree}
                          </h3>
                          {item.institution && (
                            <p className="mt-0.5 text-sm text-slate-600 dark:text-[#A8B3CF]">
                              {item.institution}
                            </p>
                          )}
                          {item.meta && (
                            <p className="mt-1 text-xs text-slate-500 dark:text-[#8A96B3]">
                              {item.meta}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 flex-col items-end gap-0.5 text-right">
                          {item.metric && (
                            <span className="text-sm font-semibold text-indigoX-600 dark:text-skyX-300">
                              {item.metric}
                            </span>
                          )}
                          <span className="text-[11px] font-medium text-slate-500 dark:text-[#8A96B3]">
                            {item.status}
                          </span>
                        </div>
                      </div>

                      {item.subjects?.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-200/75 pt-3 dark:border-white/[0.07]">
                          {item.subjects.map((subj) => (
                            <span
                              key={subj}
                              className="rounded-lg border border-slate-300/70 bg-white/60 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#CBD5E1]"
                            >
                              {subj}
                            </span>
                          ))}
                        </div>
                      )}

                      {cert?.previewImage && (
                        <div className="mt-3 border-t border-slate-200/75 pt-3 dark:border-white/[0.07]">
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
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
