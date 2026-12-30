import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

/**
 * Premium fullscreen interactive certificate viewer:
 * - High-res original image with object-fit: contain (never cropped)
 * - Zoom in / out / reset
 * - Pointer drag pan while zoomed
 * - Mobile pinch-to-zoom
 * - Previous / Next certificate + Arrow keys + Escape
 * - Fullscreen mode toggle
 * - Copy credential ID with feedback
 * - Download approved public certificate
 */
export function CertificateModal({ certificate, onClose, onPrev, onNext }) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [fullscreen, setFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const pinchRef = useRef({ active: false, dist: 0, startZoom: 1 });
  const swipeRef = useRef(null);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setCopied(false);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) document.exitFullscreen?.();
        else onClose?.();
      } else if (e.key === 'ArrowRight') {
        onNext?.();
      } else if (e.key === 'ArrowLeft') {
        onPrev?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [certificate, onClose, onPrev, onNext]);

  useEffect(() => {
    const onFs = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const zoomIn = () => setZoom((z) => Math.min(Number((z + 0.35).toFixed(2)), 3.2));
  const zoomOut = () =>
    setZoom((z) => {
      const next = Math.max(Number((z - 0.35).toFixed(2)), 1);
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const toggleFullscreen = async () => {
    if (!dialogRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await dialogRef.current.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      setFullscreen((f) => !f);
    }
  };

  const handleCopyId = async () => {
    if (!certificate?.credentialId) return;
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  // Drag pan when zoomed
  const onPointerDown = (e) => {
    if (zoom <= 1) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    setPan({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  // Mobile pinch-to-zoom
  const getTouchDist = (t) =>
    Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      swipeRef.current = null;
      pinchRef.current = {
        active: true,
        dist: getTouchDist(e.touches),
        startZoom: zoom,
      };
    } else if (e.touches.length === 1 && zoom <= 1.05) {
      swipeRef.current = e.touches[0].clientX;
    }
  };

  const onTouchMove = (e) => {
    if (pinchRef.current.active && e.touches.length === 2) {
      const ratio = getTouchDist(e.touches) / Math.max(pinchRef.current.dist, 1);
      const next = Math.min(Math.max(pinchRef.current.startZoom * ratio, 1), 3.2);
      setZoom(next);
      if (next === 1) setPan({ x: 0, y: 0 });
    }
  };

  const onTouchEnd = (e) => {
    pinchRef.current.active = false;
    if (swipeRef.current !== null && zoom <= 1.05 && onPrev && onNext) {
      const endX = e.changedTouches?.[0]?.clientX ?? swipeRef.current;
      const dx = endX - swipeRef.current;
      if (Math.abs(dx) > 48) {
        if (dx < 0) onNext();
        else onPrev();
      }
    }
    swipeRef.current = null;
  };

  const hasVerify = Boolean(certificate?.verifyUrl?.startsWith('http'));

  return (
    <AnimatePresence>
      {certificate && (
        <div
          className="fixed inset-0 z-[92] flex items-center justify-center p-2 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-viewer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050711]/90 backdrop-blur-md"
          />

          <motion.div
            ref={dialogRef}
            key={certificate.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-card relative z-10 flex w-full flex-col overflow-hidden border border-white/15 bg-[#090E20]/96 text-[#F5F7FF] shadow-2xl ${
              fullscreen ? 'h-screen max-w-none rounded-none' : 'h-[92vh] max-w-5xl rounded-2xl'
            }`}
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#050711]/85 px-4 py-3 backdrop-blur-xl">
              <div className="min-w-0">
                <h3
                  id="cert-viewer-title"
                  className="truncate font-display text-sm font-bold text-white sm:text-base"
                >
                  {certificate.title}
                </h3>
                <p className="truncate text-[11px] text-[#A8B3CF]">
                  {certificate.provider}
                  {certificate.issued ? ` • ${certificate.issued}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {onPrev && onNext && (
                  <div className="flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.04] p-0.5">
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Previous certificate"
                      className="rounded-md p-1.5 text-slate-200 transition hover:bg-white/10"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Next certificate"
                      className="rounded-md p-1.5 text-slate-200 transition hover:bg-white/10"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.04] p-0.5">
                  <button
                    type="button"
                    onClick={zoomOut}
                    aria-label="Zoom out"
                    className="rounded-md p-1.5 text-slate-200 transition hover:bg-white/10"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={resetZoom}
                    aria-label="Reset zoom"
                    className="hidden items-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-semibold text-slate-300 hover:bg-white/10 sm:inline-flex"
                  >
                    <RotateCcw className="h-3 w-3" />
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={zoomIn}
                    aria-label="Zoom in"
                    className="rounded-md p-1.5 text-slate-200 transition hover:bg-white/10"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-slate-200 transition hover:bg-white/10"
                >
                  {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>

                {certificate.previewImage && (
                  <a
                    href={certificate.previewImage}
                    download={certificate.downloadFileName || true}
                    data-cursor-action="DOWNLOAD"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#5271FF] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#425CE6]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                )}

                {hasVerify && (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-slate-200 transition hover:bg-white/10"
                    aria-label="Verify certificate"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate viewer"
                  className="rounded-lg border border-white/10 bg-white/[0.08] p-1.5 text-white transition hover:border-rose-400/40 hover:bg-rose-500/25"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Pan & Zoom Stage */}
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              className={`relative flex flex-1 items-center justify-center overflow-hidden bg-[#050711] p-4 ${
                zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
              }`}
            >
              {certificate.previewImage ? (
                <img
                  src={certificate.previewImage}
                  alt={certificate.title}
                  draggable={false}
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transition: dragRef.current.active ? 'none' : 'transform 180ms ease-out',
                  }}
                  className="max-h-full max-w-full select-none rounded-lg object-contain shadow-2xl"
                />
              ) : (
                <p className="text-sm text-[#A8B3CF]">Certificate document image not yet attached.</p>
              )}
            </div>

            {/* Credential ID Footer */}
            {(certificate.credentialId || certificate.note) && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#050711]/85 px-4 py-2.5 text-xs">
                <span className="text-[#A8B3CF]">{certificate.note || ''}</span>
                {certificate.credentialId && (
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0] transition hover:border-[#42D9FF]/45 hover:text-[#42D9FF]"
                  >
                    <span>ID: {certificate.credentialId}</span>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
