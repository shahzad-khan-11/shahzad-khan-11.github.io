import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, ExternalLink, Github } from 'lucide-react';
import { ProjectModal } from '../components/ProjectModal.jsx';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { useMotionPref } from '../context/MotionContext.jsx';
import { projects } from '../data/portfolioData.js';

const ThreeLaptopMockup = lazy(() =>
  import('../components/ThreeLaptopMockup.jsx').then((m) => ({ default: m.ThreeLaptopMockup }))
);

const PdfCaseStudyModal = lazy(() =>
  import('../components/PdfCaseStudyModal.jsx').then((m) => ({ default: m.PdfCaseStudyModal }))
);

export function Projects() {
  const { motionEnabled } = useMotionPref();
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [activePdfProject, setActivePdfProject] = useState(null);
  const selectedProject = selectedIdx !== null ? projects[selectedIdx] : null;

  const featured = projects[0];
  const rest = projects.slice(1);

  return (
    <section id="projects" data-cursor-label="PROJECTS" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-6">
        <SectionHeading
          title="Selected Work"
          subtitle="Academic and personal software projects built to solve practical problems."
        />

        {/* Featured Project — Interactive Three.js 3D Laptop Showcase */}
        {featured && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card gradient-border-animated mb-8 grid items-center gap-6 overflow-hidden rounded-2xl p-4 sm:rounded-3xl sm:p-7 lg:grid-cols-12 lg:gap-10"
          >
            <div className="w-full min-w-0 lg:col-span-7" data-cursor-action="VIEW ↗">
              <Suspense
                fallback={
                  <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F8FAFC] p-3">
                    <img
                      src={featured.laptopImage || featured.images[0]?.src}
                      alt={featured.images[0]?.alt}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                }
              >
                <ThreeLaptopMockup
                  imageSrc={featured.laptopImage || featured.images[0]?.src}
                  imageAlt={featured.title}
                  onClick={() => setSelectedIdx(0)}
                  motionEnabled={motionEnabled}
                />
              </Suspense>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-indigoX-600 dark:text-[#42D9FF]">
                  Featured Project
                </span>
                {featured.caseStudyLabel && (
                  <span className="rounded-full border border-[#5271FF]/25 bg-[#5271FF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#5271FF] dark:text-[#42D9FF]">
                    {featured.caseStudyLabel}
                  </span>
                )}
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-[#F5F7FF] sm:text-3xl">
                {featured.title}
              </h3>

              {featured.role && (
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-[#A8B3CF]">
                  {featured.role}
                </p>
              )}
              {featured.projectType && (
                <p className="text-[11px] text-slate-400 dark:text-[#8A96B3]">
                  {featured.projectType}
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#A8B3CF] sm:text-[15px]">
                {featured.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {featured.cardTech.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200/80 bg-white/75 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#CBD5E1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {featured.caseStudyPdf && (
                  <button
                    type="button"
                    onClick={() => setActivePdfProject(featured)}
                    data-cursor-action="READ"
                    className="btn-primary !px-4 !py-2 !text-xs sm:!text-sm"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Read Case Study</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedIdx(0)}
                  data-cursor-action="VIEW ↗"
                  className="btn-secondary !px-3.5 !py-2 !text-xs"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-action="VIEW ↗"
                    className="btn-secondary !px-3.5 !py-2 !text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live</span>
                  </a>
                )}

                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-action="GITHUB ↗"
                    className="btn-secondary !px-3.5 !py-2 !text-xs"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        )}

        {/* Remaining Projects — Responsive 1 / 2 / 3 Column Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, idx) => {
            const actualIndex = idx + 1;
            const cover = project.images?.[0];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-card gradient-border-hover group flex min-w-0 flex-col overflow-hidden rounded-2xl transition-all duration-250 hover:-translate-y-1 hover:border-indigoX-500/35 dark:hover:border-skyX-400/35"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIdx(actualIndex)}
                  aria-label={`View details for ${project.title}`}
                  data-cursor-action="VIEW ↗"
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-[#030712] text-left dark:border-white/[0.08]"
                >
                  {cover && (
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  {project.status === 'In Development' && (
                    <span className="absolute right-2.5 top-2.5 rounded-full border border-white/15 bg-[#030712]/80 px-2.5 py-0.5 text-[10px] font-medium text-[#42D9FF] backdrop-blur-md">
                      In Development
                    </span>
                  )}
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-medium text-slate-500 dark:text-[#8A96B3]">
                    {project.indexLabel} • {project.duration}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-[#F5F7FF] sm:text-lg">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#A8B3CF] sm:text-[13px]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.cardTech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200/80 bg-white/75 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#CBD5E1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedIdx(actualIndex)}
                      data-cursor-action="VIEW ↗"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigoX-600 transition hover:gap-1.5 dark:text-[#42D9FF]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {project.caseStudyPdf && (
                      <button
                        type="button"
                        onClick={() => setActivePdfProject(project)}
                        data-cursor-action="READ"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition hover:text-indigoX-600 dark:text-[#A8B3CF] dark:hover:text-[#42D9FF]"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Read Case Study</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedIdx(null)}
        onPrev={() => setSelectedIdx((i) => (i - 1 + projects.length) % projects.length)}
        onNext={() => setSelectedIdx((i) => (i + 1) % projects.length)}
        onReadCaseStudy={(proj) => {
          setSelectedIdx(null);
          setActivePdfProject(proj);
        }}
      />

      {activePdfProject && (
        <Suspense fallback={null}>
          <PdfCaseStudyModal
            open={Boolean(activePdfProject)}
            onClose={() => setActivePdfProject(null)}
            pdfUrl={activePdfProject.caseStudyPdf}
            title={`${activePdfProject.title} — Case Study`}
            fileName={activePdfProject.caseStudyFileName}
          />
        </Suspense>
      )}
    </section>
  );
}
