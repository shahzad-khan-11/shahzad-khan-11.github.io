import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';

const ShaderWaveBackground = lazy(() =>
  import('./ShaderWaveBackground.jsx').then((m) => ({
    default: m.ShaderWaveBackground,
  }))
);

/**
 * Reusable continuous cinematic background wrapper.
 * - When real local video assets (webmSrc / mp4Src) are provided, renders a fixed
 *   full-viewport muted looping <video> (with optional mobile 720p source), subtle
 *   dark readability overlay, tab visibility pause/resume, and motion/data-saver guards.
 * - When no video files exist yet, renders zero fake/broken video URLs and seamlessly
 *   runs the procedural Three.js GLSL liquid-glass aurora shader instead.
 */
export function BackgroundVideo({
  theme = 'dark',
  motionEnabled = true,
  webmSrc = '',
  mp4Src = '',
  mobileWebmSrc = '',
  mobileMp4Src = '',
  poster = '',
}) {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const hasVideoSource = Boolean(webmSrc || mp4Src || mobileWebmSrc || mobileMp4Src);
  const shouldUseVideo = hasVideoSource && !videoFailed && motionEnabled;

  useEffect(() => {
    if (!hasVideoSource) return undefined;
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [hasVideoSource]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldUseVideo) return undefined;

    const syncPlayback = () => {
      if (document.visibilityState === 'visible' && motionEnabled) {
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [shouldUseVideo, motionEnabled]);

  const activeWebm = isMobile && mobileWebmSrc ? mobileWebmSrc : webmSrc;
  const activeMp4 = isMobile && mobileMp4Src ? mobileMp4Src : mp4Src;

  if (shouldUseVideo && (activeWebm || activeMp4)) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden bg-[#F7F9FC] dark:bg-[#030712]"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster || undefined}
          onError={() => setVideoFailed(true)}
          className="h-full w-full object-cover opacity-80 dark:opacity-75"
        >
          {activeWebm && <source src={activeWebm} type="video/webm" />}
          {activeMp4 && <source src={activeMp4} type="video/mp4" />}
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#F7F9FC]/75 via-[#F7F9FC]/60 to-[#F7F9FC]/80 dark:from-[#050711]/55 dark:via-[#050711]/45 dark:to-[#050711]/70" />
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div
          aria-hidden="true"
          className="sk-css-aurora-fallback pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full"
        />
      }
    >
      <ShaderWaveBackground theme={theme} motionEnabled={motionEnabled} />
    </Suspense>
  );
}
