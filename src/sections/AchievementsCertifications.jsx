import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { achievements, certifications } from '../data/portfolioData.js';

export function AchievementsCertifications() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="achievements" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <SectionHeading title="Achievements & Certifications" />

        <div className="grid gap-8 md:grid-cols-2">
          {/* Subsection 1: Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-[#8A96B3]">
              Achievements
            </h3>
            <ul className="divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-md dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#0B1120]/60">
              {achievements.map((item) => (
                <li key={item.id} className="px-5 py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {item.title}
                    </h4>
                    <span
                      className={`text-xs font-medium ${
                        item.highlight
                          ? 'text-indigoX-600 dark:text-skyX-300'
                          : 'text-slate-500 dark:text-[#A8B3CF]'
                      }`}
                    >
                      {item.detail}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-[#8A96B3]">
                    {item.org}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Subsection 2: Certifications */}
          <motion.div
            id="certifications"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-[#8A96B3]">
              Certifications
            </h3>
            <ul className="divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-md dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#0B1120]/60">
              {certifications.map((cert) => {
                const hasPreview = Boolean(cert.previewImage);
                return (
                  <li
                    key={cert.id}
                    className="flex items-center justify-between gap-4 px-5 py-4"
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        {cert.title}
                      </h4>
                      {(cert.issuer || cert.date) && (
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-[#8A96B3]">
                          {[cert.issuer, cert.date].filter(Boolean).join(' • ')}
                        </p>
                      )}
                    </div>
                    {hasPreview && (
                      <button
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-indigoX-600 transition hover:border-indigoX-500/40 dark:border-white/10 dark:text-skyX-300"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
