import React from 'react';
import { motion } from 'framer-motion';

export function SectionHeading({ title, subtitle, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-9 max-w-2xl md:mb-10 ${className}`}
    >
      <h2 className="type-section-title font-bold text-[#0F172A] dark:text-[#F8FAFC]">
        {title}
      </h2>
      {subtitle && (
        <p className="type-supporting mt-2.5 text-[#475569] dark:text-[#A8B3CF]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
