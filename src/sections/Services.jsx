import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Database, FileSpreadsheet, Globe, Palette } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { services } from '../data/portfolioData.js';

const iconMap = { Globe, Database, Palette, FileSpreadsheet };

export function Services({ onInquire }) {
  return (
    <section id="services" data-cursor-label="SERVICES" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <SectionHeading
          title="How I Can Help"
          subtitle="Practical freelance support suited to my current skills and academic background."
        />

        {/* Clean 2x2 Layout */}
        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
                className="glass-card gradient-border-hover group flex flex-col rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigoX-500/35 dark:hover:border-skyX-400/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigoX-500/10 text-indigoX-600 dark:bg-white/[0.06] dark:text-skyX-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <button
                    type="button"
                    onClick={() => onInquire?.(service.title)}
                    aria-label={`Inquire about ${service.title}`}
                    data-cursor-action="CONTACT"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition group-hover:text-indigoX-600 dark:text-[#8A96B3] dark:group-hover:text-skyX-300"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-[#F8FAFC] sm:text-lg">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-[#A8B3CF]">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
