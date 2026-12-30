import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import * as pdfjsLib from 'pdfjs-dist';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Layers,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Square,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

// Served locally from public/pdf/pdf.worker.min.mjs (exact pdfjs-dist v6.5.438 match)
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf/pdf.worker.min.mjs';

function PdfPageCanvas({ pdfDoc, pageNumber, scale, onVisible }) {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !onVisible) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onVisible(pageNumber);
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pageNumber, onVisible]);

  useEffect(() => {
    if (!pdfDoc) return undefined;
    let cancelled = false;
    let renderTask = null;

    const draw = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, viewport.width, viewport.height);

        renderTask = page.render({ canvasContext: ctx, canvas, viewport });
        await renderTask.promise;
        if (!cancelled) setRendered(true);
      } catch (err) {
        if (err?.name !== 'RenderingCancelledException') {
          console.error(`Failed rendering PDF page ${pageNumber}:`, err);
        }
      }
    };

    setRendered(false);
    draw();

    return () => {
      cancelled = true;
      if (renderTask) renderTask.cancel();
    };
  }, [pdfDoc, pageNumber, scale]);

  return (
    <div
      ref={wrapperRef}
      data-page={pageNumber}
      className="relative mx-auto flex min-h-[260px] w-fit items-center justify-center overflow-hidden rounded-xl bg-white shadow-[0_18px_50px_-20px_rgba(0,0,0,0.65)]"
    >
      {!rendered && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10">
          <Loader2 className="h-5 w-5 animate-spin text-indigoX-500" />
        </div>
      )}
      <canvas ref={canvasRef} className="block max-w-full" />
      <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#050711]/75 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
        {pageNumber}
      </span>
    </div>
  );
}

/**
 * Reusable interactive PDF Case Study Reader powered by PDF.js.
 * Supports single-page stepping, continuous scroll through all pages,
 * zoom controls, fullscreen mode, direct download, open in new tab,
 * keyboard navigation, and native iframe fallback.
 */
export function PdfCaseStudyModal({ open, onClose, pdfUrl, title, fileName }) {
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1.15);
  const [scrollMode, setScrollMode] = useState(false); // false = single page, true = scroll all
  const [fullscreen, setFullscreen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [useFallback, setUseFallback] = useState(false);
  const modalRef = useRef(null);

  // Set comfortable default zoom fitting viewport width cleanly (320px–1920px)
  const getDefaultScale = () => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    if (w < 400) return 0.44;
    if (w < 640) return 0.56;
    if (w < 960) return 0.85;
    return 1.12;
  };

  useEffect(() => {
    if (!open) return;
    setScale(getDefaultScale());
    setCurrentPage(1);
    setScrollMode(false);
    setError('');
    setUseFallback(false);
  }, [open, pdfUrl]);

  // Load PDF document via PDF.js
  useEffect(() => {
    if (!open || !pdfUrl) return undefined;
    let cancelled = false;
    let loadingTask = null;

    const load = async () => {
      setLoading(true);
      setError('');
      setPdfDoc(null);
      try {
        // pdfjs-dist v6+ requires an options object ({ url } or { data }), never a bare string.
        loadingTask = pdfjsLib.getDocument({ url: pdfUrl });
        const doc = await loadingTask.promise;
        if (cancelled) {
          doc.destroy?.();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setCurrentPage(1);
      } catch (err) {
        if (!cancelled) {
          console.error('PDF.js load failed:', err);
          setError('Interactive PDF reader encountered an issue. Showing native PDF viewer.');
          setUseFallback(true);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
      if (loadingTask) loadingTask.destroy?.();
    };
  }, [open, pdfUrl]);

  // Body scroll lock + keyboard shortcuts
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (fullscreen && document.fullscreenElement) {
          document.exitFullscreen?.();
        } else {
          onClose?.();
        }
      } else if (!scrollMode && e.key === 'ArrowRight') {
        setCurrentPage((p) => Math.min(p + 1, numPages || p));
      } else if (!scrollMode && e.key === 'ArrowLeft') {
        setCurrentPage((p) => Math.max(p - 1, 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, fullscreen, scrollMode, numPages, onClose]);

  const toggleFullscreen = async () => {
    const el = modalRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen?.();
        setFullscreen(true);
      } else {
        await document.exitFullscreen?.();
        setFullscreen(false);
      }
    } catch {
      setFullscreen((f) => !f);
    }
  };

  useEffect(() => {
    const onFsChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleVisiblePage = useCallback((pageNum) => {
    setCurrentPage(pageNum);
  }, []);

  const zoomIn = () => setScale((s) => Math.min(Number((s + 0.2).toFixed(2)), 2.2));
  const zoomOut = () => setScale((s) => Math.max(Number((s - 0.2).toFixed(2)), 0.35));
  const resetZoom = () => setScale(getDefaultScale());

  const downloadName = fileName || 'Case-Study.pdf';

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-2 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-reader-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050711]/88 backdrop-blur-md"
          />

          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className={`glass-card relative z-10 flex w-full flex-col overflow-hidden border border-white/15 bg-[#090E20]/96 text-[#F5F7FF] shadow-2xl ${
              fullscreen ? 'h-screen max-w-none rounded-none' : 'h-[92vh] max-w-5xl rounded-2xl'
            }`}
          >
            {/* Reader Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#050711]/80 px-3 py-2.5 backdrop-blur-xl sm:px-5">
              <div className="min-w-0">
                <h3
                  id="pdf-reader-title"
                  className="truncate font-display text-sm font-bold text-white sm:text-base"
                >
                  {title}
                </h3>
                {numPages > 0 && (
                  <p className="text-[11px] text-[#A8B3CF]">
                    Page <span className="font-semibold text-[#42D9FF]">{currentPage}</span> / {numPages}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {!useFallback && numPages > 0 && (
                  <>
                    {/* Prev / Next */}
                    {!scrollMode && (
                      <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] p-0.5">
                        <button
                          type="button"
                          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                          disabled={currentPage <= 1}
                          aria-label="Previous page"
                          className="rounded-md p-1.5 text-slate-200 transition hover:bg-white/10 disabled:opacity-35"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="min-w-[50px] text-center text-[11px] font-semibold text-slate-200">
                          {currentPage} / {numPages}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
                          disabled={currentPage >= numPages}
                          aria-label="Next page"
                          className="rounded-md p-1.5 text-slate-200 transition hover:bg-white/10 disabled:opacity-35"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}

                    {/* View mode toggle: Single vs Scroll All */}
                    <button
                      type="button"
                      onClick={() => setScrollMode((m) => !m)}
                      title={scrollMode ? 'Switch to single page view' : 'Scroll through all pages'}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition ${
                        scrollMode
                          ? 'border-[#42D9FF]/45 bg-[#42D9FF]/15 text-[#42D9FF]'
                          : 'border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {scrollMode ? <Square className="h-3.5 w-3.5" /> : <Layers className="h-3.5 w-3.5" />}
                      <span className="hidden sm:inline">{scrollMode ? 'Single' : 'All Pages'}</span>
                    </button>

                    {/* Zoom Controls */}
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
                        title="Reset zoom"
                        className="hidden rounded-md px-1.5 py-1 text-[10px] font-semibold text-slate-300 hover:bg-white/10 sm:inline-flex items-center gap-1"
                      >
                        <RotateCcw className="h-3 w-3" />
                        {Math.round(scale * 100)}%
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
                  </>
                )}

                {/* Fullscreen */}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-slate-200 transition hover:bg-white/10"
                >
                  {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>

                {/* Open in new tab */}
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open PDF in new tab"
                  title="Open in new tab"
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-slate-200 transition hover:bg-white/10"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>

                {/* Download PDF */}
                <a
                  href={pdfUrl}
                  download={downloadName}
                  data-cursor-action="DOWNLOAD ↓"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#5271FF] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#425CE6]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                {/* Close */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close PDF reader"
                  className="rounded-lg border border-white/10 bg-white/[0.06] p-1.5 text-white transition hover:bg-rose-500/25 hover:border-rose-400/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Viewer Viewport */}
            <div className="relative flex-1 overflow-auto bg-[#060A18] p-4 sm:p-6">
              {loading && (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-[#A8B3CF]">
                  <Loader2 className="h-8 w-8 animate-spin text-[#42D9FF]" />
                  <p className="text-sm font-medium">Loading case study PDF...</p>
                </div>
              )}

              {error && (
                <div className="mb-3 flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-200">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {!loading && useFallback && (
                <iframe
                  src={pdfUrl}
                  title={title}
                  className="h-full min-h-[70vh] w-full rounded-xl border border-white/10 bg-white"
                />
              )}

              {!loading && !useFallback && pdfDoc && (
                scrollMode ? (
                  <div className="flex flex-col items-center gap-6 pb-8">
                    {Array.from({ length: numPages }, (_, i) => (
                      <PdfPageCanvas
                        key={i + 1}
                        pdfDoc={pdfDoc}
                        pageNumber={i + 1}
                        scale={scale}
                        onVisible={handleVisiblePage}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-full items-center justify-center">
                    <PdfPageCanvas
                      pdfDoc={pdfDoc}
                      pageNumber={currentPage}
                      scale={scale}
                    />
                  </div>
                )
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
