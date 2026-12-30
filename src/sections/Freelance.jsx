import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { Magnetic } from '../components/MagneticButton.jsx';
import { SocialIcon, isConfiguredSocial } from '../components/SocialIcon.jsx';
import { freelanceContent, personalInfo, socialLinks } from '../data/portfolioData.js';

export function Freelance() {
  const fiverr = socialLinks.find((item) => item.id === 'fiverr');
  const hasFiverr = isConfiguredSocial(fiverr);

  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.25rem] border border-white/12 bg-gradient-to-br from-[#090F20] via-[#11153A] to-[#0A1B2E] px-7 py-12 text-center shadow-[0_32px_90px_-30px_rgba(2,6,23,0.9)] sm:px-14 sm:py-16"
        >
          {/* Ambient internal lighting */}
          <div
            aria-hidden="true"
            className="mesh-blob-a pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-indigoX-500/30 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="mesh-blob-b pointer-events-none absolute -bottom-16 -right-12 h-72 w-72 rounded-full bg-cyanX-400/24 blur-[100px]"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open to Opportunities
            </span>

            <h2 className="fluid-section-title mt-5 font-display font-bold text-white">
              {freelanceContent.heading}
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#CBD5E1] sm:text-base">
              {freelanceContent.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Magnetic>
                <a href="#contact" className="btn-studio-primary">
                  <span>Discuss Your Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>

              {hasFiverr && (
                <Magnetic>
                  <a
                    href={fiverr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-emerald-400"
                  >
                    <SocialIcon id="fiverr" className="h-4 w-4" />
                    <span>Hire Me on Fiverr</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Magnetic>
              )}

              <Magnetic>
                <a
                  href={personalInfo.resume.fileUrl}
                  download={personalInfo.resume.fileName}
                  data-cursor-action="DOWNLOAD ↓"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/18 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/[0.12]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
