import React from 'react';
import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { languages } from '../data/portfolioData.js';

const dotMap = {
  indigo: 'bg-[#6366F1]',
  cyan: 'bg-[#22D3EE]',
  violet: 'bg-[#8B5CF6]',
};

export function Languages() {
  return (
    <section id="languages" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Communication"
          title="Languages"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {languages.map((lang, idx) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-surface flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F46E5]/10 text-[#4F46E5] dark:bg-white/[0.06] dark:text-[#22D3EE]">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${dotMap[lang.accent] || dotMap.indigo}`}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-bold text-[#101828] dark:text-[#F8FAFC]">
                    {lang.name}
                  </h3>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#667085] dark:text-[#A8B3CF]">
                  {lang.level}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
