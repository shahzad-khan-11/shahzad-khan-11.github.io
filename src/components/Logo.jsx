import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

/**
 * Luxury interlocking geometric SK monogram.
 * Sizes: desktop 42px / mobile 34px by default when `responsive` is enabled.
 */
export function Logo({
  size,
  responsive = false,
  showName = false,
  className = '',
}) {
  const { theme } = useTheme();
  const [hovered, setHovered] = useState(false);
  const isDark = theme === 'dark';

  const suffix = isDark ? 'd' : 'l';
  const silverId = `skLuxS-${suffix}`;
  const indigoId = `skLuxI-${suffix}`;
  const clipId = `skLuxClip-${suffix}`;

  const dimensionClass = responsive
    ? 'h-[34px] w-[34px] sm:h-[42px] sm:w-[42px]'
    : '';

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <svg
        width={responsive ? undefined : size || 40}
        height={responsive ? undefined : size || 40}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 transition-transform duration-300 hover:scale-[1.04] ${dimensionClass}`}
      >
        <defs>
          <linearGradient id={silverId} x1="14" y1="12" x2="106" y2="108" gradientUnits="userSpaceOnUse">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="35%" stopColor="#DCE4F0" />
                <stop offset="70%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#F1F5F9" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="55%" stopColor="#334155" />
                <stop offset="100%" stopColor="#1E293B" />
              </>
            )}
          </linearGradient>
          <linearGradient id={indigoId} x1="16" y1="18" x2="104" y2="102" gradientUnits="userSpaceOnUse">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#A5B4FC" />
                <stop offset="50%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#38BDF8" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#4F46E5" />
                <stop offset="65%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#0284C7" />
              </>
            )}
          </linearGradient>
          <clipPath id={clipId}>
            <path d="M55 20H32L14 38L44 68L30 82H14L8 92H38L58 72L28 42L38 32H55L62 20H55Z" />
            <path d="M66 20L76 14V100L66 106V20Z" />
            <path d="M76 58L108 22H94L76 42.5V58Z" />
            <path d="M76 60L109 98H94L76 77V60Z" />
            <path d="M54 57L64 47V61L54 71V57Z" />
          </clipPath>
        </defs>

        <path d="M55 20H32L14 38L44 68L30 82H14L8 92H38L58 72L28 42L38 32H55L62 20H55Z" fill={`url(#${silverId})`} />
        <path d="M28 42L58 72L52 78L22 48L28 42Z" fill={`url(#${indigoId})`} />
        <path d="M66 20L76 14V100L66 106V20Z" fill={`url(#${silverId})`} />
        <path d="M76 58L108 22H94L76 42.5V58Z" fill={`url(#${silverId})`} />
        <path d="M76 60L109 98H94L76 77V60Z" fill={`url(#${indigoId})`} />
        <path d="M54 57L64 47V61L54 71V57Z" fill={`url(#${indigoId})`} fillOpacity="0.9" />

        {hovered && (
          <g clipPath={`url(#${clipId})`}>
            <rect x="-40" y="0" width="32" height="120" fill="rgba(255,255,255,0.58)" className="sk-sheen" />
          </g>
        )}
      </svg>

      {showName && (
        <span className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-base">
          Shahzad <span className="font-normal text-slate-500 dark:text-[#A8B3CF]">Khan</span>
        </span>
      )}
    </span>
  );
}
