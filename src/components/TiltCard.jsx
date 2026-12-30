import React, { useState } from 'react';

/**
 * Premium frosted glass card with optional pointer-following spotlight
 * and gentle 3D tilt (disabled automatically on touch devices & reduced motion).
 */
export function TiltCard({
  children,
  className = '',
  tilt = true,
  spotlight = true,
  maxTilt = 4.5,
}) {
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
    spotX: 50,
    spotY: 50,
    active: false,
  });

  const isDisabled = () =>
    typeof window === 'undefined' ||
    !window.matchMedia('(pointer: fine)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMove = (e) => {
    if (isDisabled()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = tilt ? (0.5 - py) * maxTilt * 2 : 0;
    const ry = tilt ? (px - 0.5) * maxTilt * 2 : 0;
    setStyle({
      transform: `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
      spotX: px * 100,
      spotY: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
      spotX: 50,
      spotY: 50,
      active: false,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: style.transform,
        transition: style.active ? 'transform 120ms ease-out' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative ${className}`}
    >
      {spotlight && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: style.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${style.spotX}% ${style.spotY}%, rgba(99, 102, 241, 0.14), transparent 60%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
