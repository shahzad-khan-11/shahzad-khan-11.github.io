import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, Eye, Grid, Search, X } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { certifications } from '../data/portfolioData.js';

const CATEGORIES = [
  'All',
  'HackerRank',
  'Reliance Foundation',
  'Google Cloud',
  'Internships',
  'Hackathons',
  'Workshops',
  'Academic',
];

export function Certifications() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const counts = useMemo(() => {
    const map = { All: certifications.length };
    CATEGORIES.slice(1).forEach((cat) => {
      map[cat] = certifications.filter((c) => c.category === cat).length;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return certifications.filter((cert) => {
      const catMatch = category === 'All' || cert.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return [cert.title, cert.provider, cert.credentialId, cert.note, cert.category]
        .filter(Boolean)
        .some((val) => val.toLowerCase().includes(q));
    });
  }, [category, query]);

  const isDefaultCollapsed = category === 'All' && !query.trim() && !showAll;
  const displayed = useMemo(
    () => (isDefaultCollapsed ? filtered.filter((c) => c.featured).slice(0, 6) : filtered),
    [filtered, isDefaultCollapsed]
  );

  const activeCert = activeIndex !== null ? displayed[activeIndex] || null : null;

  const handlePrev = () => {
    if (displayed.length <= 1 || activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + displayed.length) % displayed.length);
  };

  const handleNext = () => {
    if (displayed.length <= 1 || activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % displayed.length);
  };

  return (
    <section
      id="certifications"
      data-cursor-label="CERTIFICATES"
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1250px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            title="Certifications & Credentials"
            subtitle="Explore my technical certifications, internships, academic training and participation in technology events and competitions."
            className="!mb-6"
          />

          <div className="relative mb-6 w-full sm:w-60">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-[#7C879E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(null);
              }}
              placeholder="Search certificates..."
              aria-label="Search certificates"
              className="w-full rounded-xl border border-slate-300/75 bg-white/80 py-2 pl-9 pr-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigoX-500/50 focus:outline-none focus:ring-2 focus:ring-indigoX-500/15 dark:border-white/[0.09] dark:bg-[#0D111C]/90 dark:text-[#F8FAFC] dark:placeholder:text-[#6B768C] dark:focus:border-[#38BDF8]/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="mb-7 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-indigoX-600 text-white dark:bg-[#6366F1]'
                    : 'border border-slate-300/70 bg-white/70 text-slate-600 hover:border-indigoX-500/35 dark:border-white/[0.08] dark:bg-[#0D111C]/75 dark:text-[#B0B8C8] dark:hover:border-white/20 dark:hover:text-[#F8FAFC]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`ml-1.5 text-[10px] ${
                    active ? 'text-white/80' : 'text-slate-400 dark:text-[#6B768C]'
                  }`}
                >
                  {counts[cat]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Compact 3 / 2 / 1 Certificate Grid — preview height 188px, uniform card heights */}
        {displayed.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-[#B0B8C8]">
            No certificates match your search.
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {displayed.map((cert, idx) => {
                const hasPreview = Boolean(cert.previewImage);
                return (
                  <motion.article
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.28, delay: Math.min(idx * 0.02, 0.12) }}
                    className="glass-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl transition-all duration-250 hover:-translate-y-1 hover:border-slate-400/50 dark:border-white/[0.08] dark:bg-[#0D111C]/88 dark:hover:border-indigoX-400/35"
                  >
                    {/* Compact Preview Area (188px height) */}
                    {hasPreview ? (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        data-cursor-action="ZOOM"
                        aria-label={`Preview ${cert.title}`}
                        className="relative flex h-[188px] w-full shrink-0 items-center justify-center overflow-hidden border-b border-slate-200/75 bg-slate-100/80 p-3 dark:border-white/[0.06] dark:bg-[#070B14]"
                      >
                        <img
                          src={cert.previewImage}
                          alt={cert.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full rounded-md object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </button>
                    ) : (
                      <div className="flex h-[188px] w-full shrink-0 flex-col items-center justify-center border-b border-slate-200/75 bg-slate-100/60 p-4 text-center dark:border-white/[0.06] dark:bg-[#070B14]">
                        <Award
                          className="h-7 w-7 text-slate-400 dark:text-[#38BDF8]/70"
                          aria-hidden="true"
                        />
                        <span className="mt-2 text-[11px] font-medium text-slate-500 dark:text-[#7C879E]">
                          {cert.provider}
                        </span>
                      </div>
                    )}

                    {/* Compact Metadata Body (Credential IDs live inside the modal!) */}
                    <div className="flex flex-1 flex-col p-4">
                      <p className="truncate text-[11px] font-medium uppercase tracking-[0.08em] text-indigoX-600 dark:text-[#38BDF8]/90">
                        {cert.provider}
                      </p>

                      <h3 className="mb-4 mt-1.5 line-clamp-2 text-[14px] font-semibold leading-snug text-slate-900 dark:text-[#F8FAFC]">
                        {cert.title}
                      </h3>

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-white/[0.06]">
                        <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[11px] text-slate-500 dark:text-[#8E99AD]">
                          <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span className="truncate">{cert.issued || 'Completed'}</span>
                        </span>

                        {hasPreview ? (
                          <button
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            data-cursor-action="VIEW"
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-300/75 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-slate-800 transition hover:border-indigoX-500/40 hover:text-indigoX-600 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-[#E2E8F0] dark:hover:border-[#38BDF8]/40 dark:hover:text-[#38BDF8]"
                          >
                            <Eye className="h-3 w-3" aria-hidden="true" />
                            <span>View Certificate</span>
                          </button>
                        ) : (
                          <span className="shrink-0 text-[10px] text-slate-400 dark:text-[#6B768C]">
                            Text record
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {category === 'All' && !query.trim() && certifications.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setShowAll((prev) => !prev);
                setActiveIndex(null);
              }}
              data-cursor-action="EXPLORE"
              className="btn-secondary inline-flex items-center gap-2 !py-2 !text-xs"
            >
              <Grid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {showAll
                  ? 'Show Featured (6)'
                  : `View All Certificates (${certifications.length})`}
              </span>
            </button>
          </div>
        )}
      </div>

      <CertificateModal
        certificate={activeCert}
        onClose={() => setActiveIndex(null)}
        onPrev={displayed.length > 1 ? handlePrev : undefined}
        onNext={displayed.length > 1 ? handleNext : undefined}
      />
    </section>
  );
}
