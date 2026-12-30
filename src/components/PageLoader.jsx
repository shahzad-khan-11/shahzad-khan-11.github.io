import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMotionPref } from '../context/MotionContext.jsx';

const WELCOME_AUDIO_URL = '/audio/welcome.mp3';
const WELCOME_SCRIPT = "Welcome to Shahzad Khan's portfolio.";

/**
 * 3-second cinematic opening introduction with automatic welcome voice.
 * - Always enabled by default (no sound toggles, no popups, no saved mute preferences).
 * - Plays once per page opening/refresh (zero sessionStorage gating).
 * - If browser autoplay is blocked, automatically plays once on first user interaction
 *   (click, tap, or keypress) without repeating or overlapping.
 */
export function PageLoader({ replayToken = 0 }) {
  const { motionEnabled } = useMotionPref();
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState('gather'); // gather | logo | title | exit

  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const lastReplayRef = useRef(0);
  const hasPlayedOnceRef = useRef(false);
  const isPlayingRef = useRef(false);
  const pendingUnlockRef = useRef(false);
  const cleanupUnlockRef = useRef(() => {});

  const clearUnlockListeners = useCallback(() => {
    cleanupUnlockRef.current();
    cleanupUnlockRef.current = () => {};
    pendingUnlockRef.current = false;
  }, []);

  const stopAudio = useCallback(() => {
    clearUnlockListeners();
    isPlayingRef.current = false;
    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore audio stop errors
    }
  }, [clearUnlockListeners]);

  const speakFallback = useCallback(() => {
    if (hasPlayedOnceRef.current || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    hasPlayedOnceRef.current = true;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(WELCOME_SCRIPT);
      utter.rate = 0.96;
      utter.pitch = 0.98;
      utter.volume = 0.8;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en-IN/i.test(v.lang)) ||
        voices.find((v) => /en-(US|GB)/i.test(v.lang));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore speech synthesis errors
    }
  }, []);

  const attachUnlockOnFirstInteraction = useCallback(
    (playFn) => {
      if (pendingUnlockRef.current || hasPlayedOnceRef.current) return;
      pendingUnlockRef.current = true;

      const onInteract = () => {
        clearUnlockListeners();
        if (!hasPlayedOnceRef.current) {
          playFn();
        }
      };

      const opts = { passive: true };
      window.addEventListener('pointerdown', onInteract, opts);
      window.addEventListener('touchstart', onInteract, opts);
      window.addEventListener('keydown', onInteract);

      cleanupUnlockRef.current = () => {
        window.removeEventListener('pointerdown', onInteract, opts);
        window.removeEventListener('touchstart', onInteract, opts);
        window.removeEventListener('keydown', onInteract);
      };
    },
    [clearUnlockListeners]
  );

  const playWelcomeAudio = useCallback(async () => {
    if (hasPlayedOnceRef.current || isPlayingRef.current) return;
    isPlayingRef.current = true;

    try {
      if (!audioRef.current) {
        const audio = new Audio(WELCOME_AUDIO_URL);
        audio.preload = 'auto';
        audio.volume = 0.8;
        audio.addEventListener('ended', () => {
          isPlayingRef.current = false;
        });
        audioRef.current = audio;
      }
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
      hasPlayedOnceRef.current = true;
      clearUnlockListeners();
    } catch (err) {
      isPlayingRef.current = false;
      if (err?.name === 'NotAllowedError') {
        // Autoplay blocked: play automatically on first click, tap, or keypress
        attachUnlockOnFirstInteraction(playWelcomeAudio);
      } else {
        // Asset error fallback: browser SpeechSynthesis
        speakFallback();
      }
    }
  }, [attachUnlockOnFirstInteraction, clearUnlockListeners, speakFallback]);

  // Replay intro cleanly when user clicks More -> Replay Intro
  useEffect(() => {
    if (replayToken > 0 && replayToken !== lastReplayRef.current && motionEnabled) {
      lastReplayRef.current = replayToken;
      stopAudio();
      hasPlayedOnceRef.current = false;
      setPhase('gather');
      setVisible(true);
    }
  }, [replayToken, motionEnabled, stopAudio]);

  const dismiss = useCallback(() => {
    hasPlayedOnceRef.current = true;
    stopAudio();
    setVisible(false);
  }, [stopAudio]);

  // Cleanup on unmount
  useEffect(() => () => stopAudio(), [stopAudio]);

  // Lock body scroll strictly while intro overlay is mounted
  useEffect(() => {
    if (!visible) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // If reduced motion skips the intro visually, still attempt the single welcome voice
  useEffect(() => {
    if (!motionEnabled) {
      setVisible(false);
      playWelcomeAudio();
    }
  }, [motionEnabled, playWelcomeAudio]);

  // Exact ~3.0s sequence timers
  useEffect(() => {
    if (!motionEnabled || !visible) return undefined;

    setPhase('gather');
    const t1 = window.setTimeout(() => setPhase('logo'), 600);
    const t2 = window.setTimeout(() => {
      setPhase('title');
      playWelcomeAudio();
    }, 1400);
    const t3 = window.setTimeout(() => setPhase('exit'), 2400);
    const t4 = window.setTimeout(() => {
      setVisible(false);
    }, 3000);

    const onKey = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible, motionEnabled, replayToken, playWelcomeAudio, dismiss]);

  // Lightweight luminous particle gathering canvas
  useEffect(() => {
    if (!visible || !motionEnabled) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = window.innerWidth < 640 ? 34 : 68;
    const particles = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.55;
      const dist = 120 + Math.random() * Math.max(canvas.width, canvas.height) * 0.42;
      return {
        sx: Math.cos(angle) * dist,
        sy: Math.sin(angle) * dist,
        tx: (Math.random() - 0.5) * 84,
        ty: (Math.random() - 0.5) * 84,
        r: 1 + Math.random() * 1.8,
        hue: i % 3 === 0 ? '56,189,248' : i % 3 === 1 ? '99,102,241' : '226,232,240',
      };
    });

    const start = performance.now();
    let rafId = 0;

    const draw = (now) => {
      const elapsed = (now - start) / 1000;
      const cx = canvas.width / 2;
      const cy = canvas.height / 2 - 20;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gather = Math.min(Math.max((elapsed - 0.05) / 1.15, 0), 1);
      const eased = 1 - Math.pow(1 - gather, 3);
      const pAlpha =
        elapsed > 1.55
          ? Math.max(0, 1 - (elapsed - 1.55) / 0.55)
          : Math.min(elapsed / 0.35, 1);

      for (const p of particles) {
        const x = cx + p.sx * (1 - eased) + p.tx * eased;
        const y = cy + p.sy * (1 - eased) + p.ty * eased;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${pAlpha * 0.8})`;
        ctx.fill();
      }

      if (elapsed >= 0.6 && elapsed <= 1.85) {
        const waveT = (elapsed - 0.6) / 1.25;
        ctx.beginPath();
        ctx.arc(cx, cy, 42 + waveT * 220, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - waveT) * 0.42})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      if (elapsed < 2.2) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [visible, motionEnabled, replayToken]);

  const showLogo = phase === 'logo' || phase === 'title' || phase === 'exit';
  const showTitle = phase === 'title' || phase === 'exit';
  const isExiting = phase === 'exit';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`intro-${replayToken}`}
          role="dialog"
          aria-label="Cinematic portfolio introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-hidden bg-[#030508]"
        >
          {/* Subtle emerging midnight lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[30rem] w-[30rem] rounded-full bg-[#6366F1]/14 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 translate-x-20 -translate-y-20 rounded-full bg-[#38BDF8]/10 blur-[110px]"
          />

          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          />

          {/* Metallic glass SK monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.76, x: 0, y: 0 }}
            animate={
              isExiting
                ? {
                    opacity: 0.16,
                    scale: 0.34,
                    x: typeof window !== 'undefined' ? -window.innerWidth * 0.41 : -340,
                    y: typeof window !== 'undefined' ? -window.innerHeight * 0.42 : -290,
                  }
                : showLogo
                ? { opacity: 1, scale: 1, x: 0, y: 0 }
                : { opacity: 0, scale: 0.78 }
            }
            transition={{ duration: isExiting ? 0.58 : 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 overflow-hidden p-2"
          >
            <svg width="108" height="108" viewBox="0 0 120 120" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="ciSilver3" x1="14" y1="12" x2="106" y2="108" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="40%" stopColor="#DCE4F0" />
                  <stop offset="76%" stopColor="#94A3B8" />
                  <stop offset="100%" stopColor="#F8FAFC" />
                </linearGradient>
                <linearGradient id="ciBlue3" x1="16" y1="18" x2="104" y2="102" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="55%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#818CF8" />
                </linearGradient>
                <clipPath id="ciClip3">
                  <path d="M55 20H32L14 38L44 68L30 82H14L8 92H38L58 72L28 42L38 32H55L62 20H55Z" />
                  <path d="M66 20L76 14V100L66 106V20Z" />
                  <path d="M76 58L108 22H94L76 42.5V58Z" />
                  <path d="M76 60L109 98H94L76 77V60Z" />
                  <path d="M54 57L64 47V61L54 71V57Z" />
                </clipPath>
              </defs>

              <path d="M55 20H32L14 38L44 68L30 82H14L8 92H38L58 72L28 42L38 32H55L62 20H55Z" fill="url(#ciSilver3)" />
              <path d="M28 42L58 72L52 78L22 48L28 42Z" fill="url(#ciBlue3)" />
              <path d="M66 20L76 14V100L66 106V20Z" fill="url(#ciSilver3)" />
              <path d="M76 58L108 22H94L76 42.5V58Z" fill="url(#ciSilver3)" />
              <path d="M76 60L109 98H94L76 77V60Z" fill="url(#ciBlue3)" />
              <path d="M54 57L64 47V61L54 71V57Z" fill="url(#ciBlue3)" fillOpacity="0.92" />

              {showLogo && (
                <g clipPath="url(#ciClip3)">
                  <motion.rect
                    x="-50"
                    y="0"
                    width="36"
                    height="120"
                    fill="rgba(255,255,255,0.72)"
                    initial={{ x: -50 }}
                    animate={{ x: 150 }}
                    transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transform: 'skewX(-18deg)' }}
                  />
                </g>
              )}
            </svg>
          </motion.div>

          {/* Name + Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={showTitle && !isExiting ? { opacity: 1, y: 0 } : { opacity: 0, y: isExiting ? -8 : 12 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-5 text-center"
          >
            <p className="font-display text-lg font-semibold tracking-[0.34em] text-[#F8FAFC] sm:text-xl">
              SHAHZAD KHAN
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-[#94A3B8]">
              Aspiring Software Developer
            </p>
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={showTitle ? { scaleX: 1, opacity: 0.85 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-3 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent"
            />
          </motion.div>

          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-8 z-20 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium tracking-wider text-[#B0B8C8] backdrop-blur-md transition hover:border-white/30 hover:text-white"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
