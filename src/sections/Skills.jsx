import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading.jsx';
import { SkillIcon } from '../components/SkillIcons.jsx';
import { additionalSkillsLine, skillGroups } from '../data/portfolioData.js';

/**
 * Compact 4-group Skills & Technologies section distinguishing
 * familiar technologies from those currently being deepened.
 */
export function Skills() {
  return (
    <section id="skills" data-cursor-label="SKILLS" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            title="Skills & Technologies"
            subtitle="Technologies I've explored through coursework, personal learning and academic projects."
            className="!mb-7"
          />

          {/* Subtle Familiar vs Currently Learning legend */}
          <div className="mb-7 flex items-center gap-4 text-xs text-slate-500 dark:text-[#A8B3CF]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-indigoX-500 dark:bg-indigoX-400" aria-hidden="true" />
              Familiar
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
              Currently Learning
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card gradient-border-hover rounded-2xl p-5 transition-colors duration-200 hover:border-indigoX-500/35 dark:hover:border-skyX-400/30"
            >
              <h3 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                {group.title}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const isLearning = skill.status === 'learning';
                  return (
                    <li
                      key={skill.name}
                      title={isLearning ? `${skill.name} — Currently Learning` : `${skill.name} — Familiar`}
                      className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        isLearning
                          ? 'border-[#22D3EE]/35 bg-[#22D3EE]/[0.07] text-slate-800 dark:border-[#22D3EE]/30 dark:bg-[#22D3EE]/[0.08] dark:text-[#E2E8F0]'
                          : 'border-slate-200/80 bg-white/75 text-slate-800 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#E2E8F0]'
                      }`}
                    >
                      <SkillIcon icon={skill.icon} className="h-4 w-4 shrink-0" />
                      <span>{skill.name}</span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isLearning ? 'bg-[#22D3EE]' : 'bg-indigoX-500/75 dark:bg-indigoX-400/80'
                        }`}
                      />
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="mt-5 text-sm text-slate-500 dark:text-[#8A96B3]">
          {additionalSkillsLine}
        </p>
      </div>
    </section>
  );
}
