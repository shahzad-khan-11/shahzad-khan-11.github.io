import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Maximize2,
  X,
} from 'lucide-react';

export function ProjectModal({ project, onClose, onPrev, onNext, onReadCaseStudy }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    setImgIndex(0);
    setFullscreen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (fullscreen) setFullscreen(false);
        else onClose();
      } else if (e.key === 'ArrowLeft' && !fullscreen) {
        onPrev?.();
      } else if (e.key === 'ArrowRight' && !fullscreen) {
        onNext?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, fullscreen, onClose, onPrev, onNext]);

  const images = project?.images || [];
  const activeImage = images[imgIndex] || images[0];
  const techList = project?.allTech || project?.cardTech || [];
  const hasLive = Boolean(project?.liveUrl?.startsWith('http'));
  const hasGithub = Boolean(project?.githubUrl?.startsWith('http'));
  const hasPdf = Boolean(project?.caseStudyPdf);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050711]/82 backdrop-blur-sm"
          />

          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white/95 dark:bg-[#090E20]/96"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/90 px-4 py-3 backdrop-blur-lg dark:border-white/10 dark:bg-[#090E20]/90 sm:px-5">
              <span className="min-w-0 truncate text-xs font-semibold text-slate-500 dark:text-[#A8B3CF]">
                {project.indexLabel} • {project.duration}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:text-indigoX-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-[#42D9FF]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:text-indigoX-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-[#42D9FF]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Authentic Screenshot Gallery (with mobile swipe support) */}
            {activeImage && (
              <div className="border-b border-slate-200/80 bg-[#050711] dark:border-white/10">
                <div
                  onTouchStart={(e) => {
                    touchStartX.current = e.touches[0]?.clientX ?? null;
                  }}
                  onTouchEnd={(e) => {
                    if (touchStartX.current === null || images.length <= 1) return;
                    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                    const dx = endX - touchStartX.current;
                    touchStartX.current = null;
                    if (Math.abs(dx) > 42) {
                      setImgIndex((i) =>
                        dx < 0 ? (i + 1) % images.length : (i - 1 + images.length) % images.length
                      );
                    }
                  }}
                  className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-slate-100 p-2 dark:bg-[#0B1120]"
                >
                  <img
                    src={activeImage.src}
                    alt={activeImage.alt}
                    className="max-h-full max-w-full rounded-md object-contain shadow-md"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setImgIndex((i) => (i - 1 + images.length) % images.length)}
                        aria-label="Previous screenshot"
                        className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050711]/70 text-white backdrop-blur-md transition hover:bg-[#050711]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setImgIndex((i) => (i + 1) % images.length)}
                        aria-label="Next screenshot"
                        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#050711]/70 text-white backdrop-blur-md transition hover:bg-[#050711]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setFullscreen(true)}
                    aria-label="View screenshot fullscreen"
                    data-cursor-action="ZOOM +"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#050711]/75 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:bg-[#050711]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Expand</span>
                  </button>
                </div>

                {/* Caption + Thumbnail Strip */}
                {(activeImage.caption || images.length > 1) && (
                  <div className="bg-white/90 px-4 py-3 dark:bg-[#070B18]">
                    {activeImage.caption && (
                      <p className="text-center text-xs text-slate-600 dark:text-[#A8B3CF]">
                        {activeImage.caption}{' '}
                        {images.length > 1 && (
                          <span className="font-semibold text-indigoX-600 dark:text-[#42D9FF]">
                            ({imgIndex + 1} / {images.length})
                          </span>
                        )}
                      </p>
                    )}

                    {images.length > 1 && (
                      <div className="no-scrollbar mt-2.5 flex justify-center gap-2 overflow-x-auto pb-1">
                        {images.map((im, idx) => (
                          <button
                            key={im.src}
                            type="button"
                            onClick={() => setImgIndex(idx)}
                            aria-label={`Show screenshot ${idx + 1}`}
                            className={`h-11 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
                              idx === imgIndex
                                ? 'border-indigoX-500 ring-2 ring-indigoX-500/30 dark:border-[#42D9FF]'
                                : 'border-slate-300/60 opacity-65 hover:opacity-100 dark:border-white/15'
                            }`}
                          >
                            <img src={im.src} alt="" className="h-full w-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-indigoX-600 dark:text-[#42D9FF]">
                  {project.projectType || project.category}
                </span>
                {project.caseStudyLabel && (
                  <span className="rounded-full border border-[#5271FF]/25 bg-[#5271FF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#5271FF] dark:text-[#42D9FF]">
                    {project.caseStudyLabel}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F5F7FF]"
              >
                {project.title}
              </h3>

              {project.role && (
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-[#A8B3CF]">
                  Role: <span className="text-slate-800 dark:text-[#F5F7FF]">{project.role}</span>
                </p>
              )}

              <p className="type-supporting mt-3 text-slate-600 dark:text-[#A8B3CF]">
                {project.fullDescription}
              </p>

              {project.challenges && (
                <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                    Key Challenge
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-[#A8B3CF]">
                    {project.challenges}
                  </p>
                </div>
              )}

              {project.features?.length > 0 && (
                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                    Features
                  </h4>
                  <ul className="mt-2.5 grid gap-1.5 text-sm text-slate-700 dark:text-[#CBD5E1] sm:grid-cols-2">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigoX-500 dark:bg-[#42D9FF]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {techList.length > 0 && (
                <div className="mt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                    Technology Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {techList.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-slate-200/80 bg-white/75 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#CBD5E1]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(hasPdf || hasLive || hasGithub) && (
                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-slate-200/80 pt-5 dark:border-white/10">
                  {hasPdf && (
                    <button
                      type="button"
                      onClick={() => onReadCaseStudy?.(project)}
                      data-cursor-action="READ"
                      className="btn-primary"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Read Case Study</span>
                    </button>
                  )}
                  {hasLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-action="VIEW ↗"
                      className="btn-secondary"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Website</span>
                    </a>
                  )}
                  {hasGithub && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-action="GITHUB ↗"
                      className="btn-secondary"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          <AnimatePresence>
            {fullscreen && activeImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setFullscreen(false)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-black/95 p-4"
              >
                <button
                  type="button"
                  onClick={() => setFullscreen(false)}
                  aria-label="Exit fullscreen"
                  className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white"
                >
                  <X className="h-5 w-5" />
                </button>
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[90vh] max-w-[94vw] rounded-xl bg-white object-contain"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}
