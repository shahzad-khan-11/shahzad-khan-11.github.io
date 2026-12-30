import React from 'react';
import { motion } from 'framer-motion';

/**
 * Realistic laptop + subtle floating phone device frame showcasing project
 * screenshots or clearly labeled illustrative previews.
 */
export function DeviceShowcase({ project, onPreview }) {
  const mainImage = project.images?.[0];

  return (
    <div className="group relative mx-auto w-full max-w-[600px] pt-2">
      {/* Subtle radial glow behind hardware frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-4 rounded-full blur-3xl opacity-45 transition-opacity duration-500 group-hover:opacity-70 ${
          project.accent === 'cyan'
            ? 'bg-cyanX-400/20'
            : project.accent === 'violet'
            ? 'bg-violetX-500/22'
            : 'bg-indigoX-500/24'
        }`}
      />

      {/* Laptop Mockup */}
      <motion.button
        type="button"
        onClick={onPreview}
        aria-label={`Inspect ${project.title} preview`}
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigoX-400 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-obsidian-950"
      >
        {/* Screen Lid */}
        <div className="relative overflow-hidden rounded-t-[1.35rem] rounded-b-md border border-slate-700/70 bg-gradient-to-b from-slate-800 to-slate-900 p-2 pb-2.5 shadow-[0_30px_70px_-24px_rgba(2,6,23,0.8)] sm:p-2.5">
          {/* Webcam dot */}
          <div className="mx-auto mb-1.5 flex h-1.5 w-1.5 items-center justify-center rounded-full bg-slate-600/80" />

          {/* Screen Display */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#050816]">
            {mainImage && (
              <img
                src={mainImage.src}
                alt={mainImage.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            )}

            {/* Subtle glass diagonal glare */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.09]"
            />

            {/* Status / Illustrative badge */}
            {mainImage?.illustrative && (
              <span className="absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-[#050816]/75 px-2.5 py-0.5 text-[10px] font-medium text-slate-200 backdrop-blur-md">
                Illustrative Preview
              </span>
            )}
          </div>
        </div>

        {/* Laptop Base Lip */}
        <div className="relative mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl bg-gradient-to-b from-slate-300 via-slate-400 to-slate-600 shadow-lg dark:from-slate-600 dark:via-slate-700 dark:to-slate-900">
          <div className="mx-auto h-1 w-20 rounded-b-md bg-slate-500/60 dark:bg-slate-950/60" />
        </div>
      </motion.button>

      {/* Companion Mobile Peek Frame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="pointer-events-none absolute -bottom-3 -right-2 hidden w-24 overflow-hidden rounded-[1.2rem] border-2 border-slate-700/80 bg-[#050816] p-1 shadow-2xl sm:block md:w-28"
      >
        <div className="mx-auto mb-1 h-1 w-8 rounded-full bg-slate-700/90" />
        <div className="relative aspect-[9/16] overflow-hidden rounded-[0.85rem] bg-[#090F20]">
          {mainImage && (
            <img
              src={mainImage.src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-left"
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}
