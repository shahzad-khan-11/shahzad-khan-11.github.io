import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, MapPin, Printer, X } from 'lucide-react';
import {
  achievements,
  additionalSkillsLine,
  education,
  personalInfo,
  projects,
  skillGroups,
} from '../data/portfolioData.js';

export function ResumeModal({ open, onClose, hasResumeFile }) {
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#060912]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22 }}
            className="glass-card relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white/95 dark:bg-[#0B1120]/95"
          >
            <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-4 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-indigoX-600 dark:text-skyX-300" />
                <h3 id="resume-modal-title" className="text-sm font-semibold text-slate-900 dark:text-white">
                  Resume Summary — {personalInfo.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume view"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div id="printable-resume" className="p-6">
              <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {personalInfo.name}
                </h4>
                <p className="mt-0.5 text-sm font-medium text-indigoX-600 dark:text-skyX-300">
                  {personalInfo.title}
                </p>
                <p className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#A8B3CF]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {personalInfo.location}
                  </span>
                  <span>• {personalInfo.email}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#CBD5E1]">
                  {personalInfo.resume.summary}
                </p>
              </div>

              <div className="mt-4">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                  Education
                </h5>
                <div className="mt-2 space-y-2">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-[#A8B3CF]">
                        {[edu.institution, edu.meta, edu.metric, edu.status].filter(Boolean).join(' • ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                  Technical Skills
                </h5>
                <div className="mt-2 space-y-1 text-xs text-slate-700 dark:text-[#CBD5E1]">
                  {skillGroups.map((g) => (
                    <p key={g.id}>
                      <strong className="text-slate-900 dark:text-white">{g.title}:</strong>{' '}
                      {g.items.map((i) => i.name).join(', ')}
                    </p>
                  ))}
                  <p className="pt-1 text-slate-500 dark:text-[#8A96B3]">{additionalSkillsLine}</p>
                </div>
              </div>

              <div className="mt-4">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                  Projects
                </h5>
                <div className="mt-2 space-y-2">
                  {projects.map((p) => (
                    <div key={p.id}>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {p.title}{' '}
                        <span className="text-xs font-normal text-slate-500 dark:text-[#8A96B3]">
                          ({p.duration})
                        </span>
                      </p>
                      <p className="text-xs text-slate-600 dark:text-[#A8B3CF]">{p.shortDescription}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8A96B3]">
                  Achievements
                </h5>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-[#CBD5E1]">
                  {achievements.map((item) => (
                    <li key={item.id}>
                      • <strong className="text-slate-900 dark:text-white">{item.title}</strong> — {item.badge} ({item.organization})
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200/80 px-6 py-3.5 dark:border-white/10">
              <button type="button" onClick={() => window.print()} className="btn-secondary !py-2 !text-xs">
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save PDF</span>
              </button>
              {hasResumeFile && (
                <a
                  href={personalInfo.resume.fileUrl}
                  download={personalInfo.resume.fileName}
                  className="btn-primary !py-2 !text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
