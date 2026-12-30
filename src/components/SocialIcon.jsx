import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export function SocialIcon({ id, className = 'h-4 w-4' }) {
  if (id === 'linkedin') return <Linkedin className={className} aria-hidden="true" />;
  if (id === 'github') return <Github className={className} aria-hidden="true" />;
  if (id === 'email') return <Mail className={className} aria-hidden="true" />;

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="17.5" cy="17.5" r="2.2" fill="currentColor" />
      <path
        d="M5.5 19.5V10.5C5.5 7.5 7.6 5.5 10.7 5.5C12 5.5 13 5.8 13.7 6.3V9.1C13 8.6 12.2 8.3 11.2 8.3C9.8 8.3 8.9 9.1 8.9 10.6V11.1H13.5V19.5H10.1V13.8H8.9V19.5H5.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Only renders links that have a valid destination (http/https or mailto:).
 */
export function isConfiguredSocial(item) {
  return Boolean(
    item?.url && (item.url.startsWith('http://') || item.url.startsWith('https://') || item.url.startsWith('mailto:'))
  );
}
