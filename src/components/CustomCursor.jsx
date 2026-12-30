import React, { useEffect, useRef } from 'react';
import { useMotionPref } from '../context/MotionContext.jsx';

const SECTION_THEMES = {
  HOME: { primary: '#6366F1', secondary: '#38BDF8', rgb: ['99,102,241', '56,189,248', '248,250,252'] },
  ABOUT: { primary: '#818CF8', secondary: '#38BDF8', rgb: ['129,140,248', '56,189,248', '248,250,252'] },
  SKILLS: { primary: '#38BDF8', secondary: '#6366F1', rgb: ['56,189,248', '99,102,241', '248,250,252'] },
  PROJECTS: { primary: '#6366F1', secondary: '#38BDF8', rgb: ['99,102,241', '56,189,248', '248,250,252'] },
  EXPERIENCE: { primary: '#6366F1', secondary: '#38BDF8', rgb: ['99,102,241', '56,189,248', '248,250,252'] },
  AWARDS: { primary: '#D4B47B', secondary: '#F5E8C8', rgb: ['212,180,123', '245,232,200', '255,255,255'] },
  CERTIFICATES: { primary: '#38BDF8', secondary: '#6366F1', rgb: ['56,189,248', '99,102,241', '248,250,252'] },
  EDUCATION: { primary: '#6366F1', secondary: '#94A3B8', rgb: ['99,102,241', '148,163,184', '248,250,252'] },
  SERVICES: { primary: '#6366F1', secondary: '#38BDF8', rgb: ['99,102,241', '56,189,248', '248,250,252'] },
  CONTACT: { primary: '#34D399', secondary: '#38BDF8', rgb: ['52,211,153', '56,189,248', '248,250,252'] },
  'BACK TO TOP': { primary: '#6366F1', secondary: '#38BDF8', rgb: ['99,102,241', '56,189,248', '248,250,252'] },
};

const MAX_PARTICLES = 48;

/**
 * Resolve the actual section label beneath viewport coordinates (x, y).
 * Checks elementFromPoint first, then falls back cleanly to vertical section bounds
 * so labels never get stuck on HOME while scrolling or over transparent gaps.
 */
function resolveSectionLabel(x, y) {
  const el = document.elementFromPoint(x, y);
  const direct = el?.closest?.('[data-cursor-label]')?.getAttribute('data-cursor-label');
  if (direct) return direct;

  const sections = document.querySelectorAll('section[data-cursor-label], footer[data-cursor-label]');
  for (const sec of sections) {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= y && rect.bottom >= y) {
      return sec.getAttribute('data-cursor-label') || 'HOME';
    }
  }
  return 'HOME';
}

/**
 * Compact refined cursor ring (50px default, 75px interactive):
 * - Native OS mouse pointer ALWAYS preserved & visible
 * - Thin translucent ring + subtle particle trail + readable pill label below ring
 * - Automatically fades & hides label over reading paragraphs so text is unobstructed
 * - Accurate live section detection on both pointer move and scroll
 */
export function CustomCursor() {
  const { motionEnabled } = useMotionPref();
  const canvasRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!motionEnabled || typeof window === 'undefined') {
      root.classList.remove('sk-custom-cursor-active');
      return undefined;
    }
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      root.classList.remove('sk-custom-cursor-active');
      return undefined;
    }

    const canvas = canvasRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!canvas || !ring || !labelEl) {
      root.classList.remove('sk-custom-cursor-active');
      return undefined;
    }

    let ctx = null;
    try {
      ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('2D context unavailable');
      root.classList.add('sk-custom-cursor-active');
    } catch {
      root.classList.remove('sk-custom-cursor-active');
      return undefined;
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const pool = Array.from({ length: MAX_PARTICLES }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 1.4,
      age: 0,
      life: 0.5,
      color: '56,189,248',
    }));

    const ripples = [];

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let lastMouseX = mouseX;
    let lastMouseY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    let ringRadius = 25;
    let targetDiameter = 50;
    let visible = false;
    let emitAccumulator = 0;
    let clickPulse = 0;
    let currentSection = 'HOME';
    let currentLabel = 'HOME';
    let isInteractive = false;
    let isInInput = false;
    let isOverText = false;
    let scrollTicking = false;

    const spawnParticle = (x, y, vx, vy, life, color) => {
      for (let i = 0; i < MAX_PARTICLES; i += 1) {
        const p = pool[i];
        if (!p.active) {
          p.active = true;
          p.x = x;
          p.y = y;
          p.vx = vx;
          p.vy = vy;
          p.r = 1 + Math.random() * 1.4;
          p.age = 0;
          p.life = life;
          p.color = color;
          return;
        }
      }
    };

    const emitFromCircumference = (count, speedFactor = 1) => {
      const theme = SECTION_THEMES[currentSection] || SECTION_THEMES.HOME;
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const px = ringX + Math.cos(angle) * ringRadius;
        const py = ringY + Math.sin(angle) * ringRadius;
        const dispersion = (14 + Math.random() * 20) * speedFactor;
        const vx = Math.cos(angle) * dispersion;
        const vy = Math.sin(angle) * dispersion;
        const life = 0.35 + Math.random() * 0.4;
        const color = theme.rgb[Math.floor(Math.random() * theme.rgb.length)];
        spawnParticle(px, py, vx, vy, life, color);
      }
    };

    const applyThemeColors = (sectionKey) => {
      const theme = SECTION_THEMES[sectionKey] || SECTION_THEMES.HOME;
      ring.style.setProperty('--sk-c1', theme.primary);
      ring.style.setProperty('--sk-c2', theme.secondary);
    };

    const updateContextLabel = (x, y) => {
      const el = document.elementFromPoint(x, y);
      const inInput = Boolean(
        el?.closest?.('input, textarea, select, [contenteditable="true"]')
      );
      isInInput = inInput;

      const sectionKey = resolveSectionLabel(x, y);
      if (sectionKey !== currentSection) {
        currentSection = sectionKey;
        applyThemeColors(sectionKey);
      }

      const actionEl = el?.closest?.('[data-cursor-action]');
      const actionLabel = actionEl?.getAttribute('data-cursor-action') || '';
      isInteractive = Boolean(actionLabel) || Boolean(el?.closest?.('a, button, [role="button"]'));

      const overText =
        !isInteractive &&
        !inInput &&
        Boolean(
          el?.closest?.('p, li, dd, dt, blockquote, figcaption, .type-body, .type-supporting')
        );
      isOverText = overText;

      const nextLabel = actionLabel || sectionKey;
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        labelEl.textContent = currentLabel;
      }

      // Compact requested sizes: 50px default, 75px interactive
      if (inInput) {
        targetDiameter = 34;
      } else if (isInteractive) {
        targetDiameter = 75;
      } else if (overText) {
        targetDiameter = 42;
      } else {
        targetDiameter = 50;
      }

      ring.dataset.interactive = isInteractive && !inInput ? 'true' : 'false';
      ring.dataset.input = inInput ? 'true' : 'false';
      ring.dataset.text = overText ? 'true' : 'false';
      labelEl.style.opacity = inInput || overText ? '0' : visible ? '1' : '0';
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        lastMouseX = mouseX;
        lastMouseY = mouseY;
        ring.style.opacity = '0.9';
        labelEl.textContent = currentLabel;
        applyThemeColors(currentSection);
      }
      updateContextLabel(mouseX, mouseY);
    };

    const onScroll = () => {
      if (!visible || scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        scrollTicking = false;
        updateContextLabel(mouseX, mouseY);
      });
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = '0';
    };

    const onClick = (e) => {
      if (!visible || isInInput) return;
      clickPulse = 1;
      emitFromCircumference(10, 1.9);
      const theme = SECTION_THEMES[currentSection] || SECTION_THEMES.HOME;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        r: ringRadius * 0.55,
        age: 0,
        life: 0.44,
        color: theme.rgb[1],
      });
    };

    const onEnter = () => {
      visible = true;
      ring.style.opacity = '0.9';
    };

    applyThemeColors(currentSection);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseenter', onEnter);
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onClick, { passive: true });

    let lastTime = performance.now();
    let rafId = 0;

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Ultra-smooth, responsive minimal-delay follow
      ringX += (mouseX - ringX) * 0.34;
      ringY += (mouseY - ringY) * 0.34;

      const dx = mouseX - lastMouseX;
      const dy = mouseY - lastMouseY;
      const speed = Math.hypot(dx, dy);
      lastMouseX = mouseX;
      lastMouseY = mouseY;

      if (visible && !isInInput && speed > 2.2) {
        emitAccumulator += Math.min(speed * (isOverText ? 0.03 : 0.08), 2.2);
        const toEmit = Math.floor(emitAccumulator);
        if (toEmit > 0) {
          emitAccumulator -= toEmit;
          emitFromCircumference(Math.min(toEmit, 2), Math.min(0.55 + speed * 0.02, 1.25));
        }
      }

      clickPulse *= 0.85;
      const currentScale = 1 - clickPulse * 0.14;
      ringRadius = (targetDiameter * currentScale) / 2;

      const safeX = Math.min(Math.max(ringX, 16), window.innerWidth - 16);
      const safeY = Math.min(Math.max(ringY, 16), window.innerHeight - 16);

      ring.style.width = `${targetDiameter}px`;
      ring.style.height = `${targetDiameter}px`;
      ring.style.transform = `translate3d(${safeX}px, ${safeY}px, 0) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
      ring.style.opacity = visible ? (isInInput ? '0.2' : isOverText ? '0.22' : '0.88') : '0';

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < MAX_PARTICLES; i += 1) {
        const p = pool[i];
        if (!p.active) continue;
        p.age += dt;
        if (p.age >= p.life) {
          p.active = false;
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.95;
        p.vy *= 0.95;
        const alpha = (1 - p.age / p.life) * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.age += dt;
        if (rp.age >= rp.life) {
          ripples.splice(i, 1);
          continue;
        }
        const t = rp.age / rp.life;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r + t * 44, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rp.color}, ${((1 - t) * 0.5).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      root.classList.remove('sk-custom-cursor-active');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseenter', onEnter);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onClick);
    };
  }, [motionEnabled]);

  if (!motionEnabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2147483646]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        data-interactive="false"
        data-input="false"
        data-text="false"
        className="sk-ambient-ring"
      >
        <span className="sk-ambient-ring-spin" />
        <span ref={labelRef} className="sk-ambient-ring-label">
          HOME
        </span>
      </div>
    </>
  );
}
