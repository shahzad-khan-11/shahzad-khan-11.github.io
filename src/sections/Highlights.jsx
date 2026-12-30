import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { highlights } from '../data/portfolioData.js';

function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setDisplay(value);
      return undefined;
    }
    const duration = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

export function Highlights() {
  return (
    <section aria-label="Professional Highlights" className="relative py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-surface grid grid-cols-2 divide-y divide-[#101828]/8 overflow-hidden rounded-3xl dark:divide-white/[0.07] md:grid-cols-4 md:divide-x md:divide-y-0"
        >
          {highlights.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col items-center justify-center px-4 py-6 text-center sm:px-6 sm:py-7 ${
                idx % 2 === 1 ? 'border-l border-[#101828]/8 dark:border-white/[0.07] md:border-l-0' : ''
              }`}
            >
              {item.numeric ? (
                <p className="font-display text-2xl font-bold tracking-tight text-[#101828] dark:text-[#F8FAFC] sm:text-3xl lg:text-[2.15rem]">
                  <AnimatedCounter
                    value={item.value}
                    decimals={item.decimals || 0}
                    suffix={item.suffix}
                  />
                </p>
              ) : (
                <p className="font-display text-lg font-bold tracking-tight text-[#8A692C] dark:text-[#F3E5C8] sm:text-xl">
                  {item.value}
                  {item.sublabel && (
                    <span className="mt-0.5 block text-xs font-semibold text-[#B89456] dark:text-[#D4B47B]">
                      {item.sublabel}
                    </span>
                  )}
                </p>
              )}
              <p className="mt-1.5 text-xs font-medium text-[#667085] dark:text-[#A8B3CF] sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
