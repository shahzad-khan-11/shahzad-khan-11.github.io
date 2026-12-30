import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Logo } from '../components/Logo.jsx';
import { SocialIcon, isConfiguredSocial } from '../components/SocialIcon.jsx';
import { personalInfo, primaryNavLinks, socialLinks } from '../data/portfolioData.js';

export function Footer() {
  const year = new Date().getFullYear();
  const configuredSocials = socialLinks.filter(isConfiguredSocial);

  return (
    <footer data-cursor-label="BACK TO TOP" className="relative z-[1] mt-8 overflow-hidden border-t border-slate-200/80 dark:border-white/[0.08]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-24 h-44 bg-gradient-to-r from-[#5271FF]/10 via-[#8B5CF6]/12 to-[#42D9FF]/10 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-[1250px] px-4 py-8 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <a href="#home" aria-label="Back to home" className="inline-flex">
            <Logo size={34} showName />
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {primaryNavLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                data-cursor-action="GO TO"
                className="text-xs font-medium text-slate-600 transition hover:text-indigoX-600 dark:text-[#A8B3CF] dark:hover:text-skyX-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {configuredSocials.map((item) => {
              const isExternal = item.url.startsWith('http');
              return (
                <a
                  key={item.id}
                  href={item.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  data-cursor-action={
                    item.id === 'github'
                      ? 'GITHUB ↗'
                      : item.id === 'linkedin'
                      ? 'LINKEDIN ↗'
                      : item.id === 'fiverr'
                      ? 'FIVERR ↗'
                      : 'CONTACT'
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/70 text-slate-600 transition hover:border-indigoX-500/40 hover:text-indigoX-600 dark:border-white/10 dark:text-[#A8B3CF] dark:hover:border-skyX-400/40 dark:hover:text-skyX-300"
                >
                  <SocialIcon id={item.id} className="h-4 w-4" />
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              data-cursor-action="TOP ↑"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigoX-600 text-white transition hover:-translate-y-0.5 hover:bg-indigoX-500"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-1.5 border-t border-slate-200/70 pt-5 text-xs text-slate-500 dark:border-white/[0.06] dark:text-[#8A96B3] sm:flex-row">
          <p>© {year} {personalInfo.name}. All rights reserved.</p>
          <p>Designed and Developed by Shahzad Khan</p>
        </div>
      </div>
    </footer>
  );
}
