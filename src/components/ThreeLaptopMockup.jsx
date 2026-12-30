import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function paintFallbackScreen(ctx, w, h, label) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#F8FAFC');
  grad.addColorStop(1, '#EEF2FF');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, w, 40);
  ['#F87171', '#FBBF24', '#34D399'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(22 + i * 18, 20, 5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.fillText('brandpulse-ai-three.vercel.app', w / 2 - 96, 24);
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(label || 'BrandPulse AI', 48, 112);
}

/**
 * Responsive Three.js 3D laptop mockup for the primary featured project.
 * - Desktop: Interactive 3D laptop with auto-fit camera distance so it never crops.
 * - Mobile / narrow viewport / reduced-motion / low-spec / WebGL failure:
 *   Clean lightweight CSS laptop mockup displaying the authentic screenshot with zero overflow.
 */
export function ThreeLaptopMockup({ imageSrc, imageAlt, onClick, motionEnabled = true }) {
  const containerRef = useRef(null);
  const [useStaticLaptop, setUseStaticLaptop] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.innerWidth < 768 ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      Boolean(navigator.connection?.saveData)
    );
  });

  // Switch seamlessly between static CSS laptop and WebGL 3D laptop on resize / motion toggle
  useEffect(() => {
    const checkMode = () => {
      const shouldStatic =
        !motionEnabled ||
        window.innerWidth < 768 ||
        window.matchMedia('(pointer: coarse)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        Boolean(navigator.connection?.saveData);
      setUseStaticLaptop(shouldStatic);
    };
    checkMode();
    window.addEventListener('resize', checkMode, { passive: true });
    return () => window.removeEventListener('resize', checkMode);
  }, [motionEnabled]);

  useEffect(() => {
    if (useStaticLaptop) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setUseStaticLaptop(true);
      return undefined;
    }

    const fitCameraForAspect = (camera, w, h) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.7);
      camera.aspect = aspect;
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      // Guarantee full 3.5-unit-wide laptop + slight tilt stays visible with breathing room
      const distByHeight = 2.65 / (2 * Math.tan(fovRad / 2));
      const distByWidth = 4.35 / (2 * Math.tan(fovRad / 2) * aspect);
      const z = Math.max(distByHeight, distByWidth, 5.4);
      camera.position.set(0, z * 0.22, z);
      camera.lookAt(0, 0.36, 0);
      camera.updateProjectionMatrix();
    };

    const width = Math.max(container.clientWidth || 540, 260);
    const height = Math.max(container.clientHeight || 340, 200);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e) => {
      e.preventDefault();
      setUseStaticLaptop(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    fitCameraForAspect(camera, width, height);

    const root = new THREE.Group();
    scene.add(root);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1a243b,
      metalness: 0.72,
      roughness: 0.34,
    });
    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0x3b4963,
      metalness: 0.8,
      roughness: 0.28,
    });

    const baseGeo = new THREE.BoxGeometry(3.5, 0.1, 2.22);
    const baseMesh = new THREE.Mesh(baseGeo, bodyMat);
    baseMesh.position.set(0, -0.5, 0);
    root.add(baseMesh);

    const kbGeo = new THREE.PlaneGeometry(3.04, 1.32);
    const kbMat = new THREE.MeshStandardMaterial({
      color: 0x090f1f,
      roughness: 0.65,
      metalness: 0.2,
    });
    const kbMesh = new THREE.Mesh(kbGeo, kbMat);
    kbMesh.rotation.x = -Math.PI / 2;
    kbMesh.position.set(0, -0.445, -0.18);
    root.add(kbMesh);

    const tpGeo = new THREE.PlaneGeometry(0.98, 0.56);
    const tpMesh = new THREE.Mesh(tpGeo, edgeMat);
    tpMesh.rotation.x = -Math.PI / 2;
    tpMesh.position.set(0, -0.444, 0.72);
    root.add(tpMesh);

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, -0.45, -1.07);
    root.add(lidPivot);

    const lidGeo = new THREE.BoxGeometry(3.5, 2.24, 0.08);
    const lidMesh = new THREE.Mesh(lidGeo, bodyMat);
    lidMesh.position.set(0, 1.12, -0.04);
    lidPivot.add(lidMesh);

    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 1280;
    screenCanvas.height = 800;
    const ctx = screenCanvas.getContext('2d');
    if (ctx) {
      paintFallbackScreen(ctx, screenCanvas.width, screenCanvas.height, imageAlt);
    }

    const canvasTex = new THREE.CanvasTexture(screenCanvas);
    canvasTex.colorSpace = THREE.SRGBColorSpace;
    canvasTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    canvasTex.needsUpdate = true;

    const screenGeo = new THREE.PlaneGeometry(3.26, 2.04);
    const screenMat = new THREE.MeshBasicMaterial({
      map: canvasTex,
      toneMapped: false,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.12, 0.008);
    lidPivot.add(screenMesh);

    let cancelled = false;
    if (imageSrc && ctx) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (cancelled) return;
        const cw = screenCanvas.width;
        const ch = screenCanvas.height;

        const bg = ctx.createLinearGradient(0, 0, cw, ch);
        bg.addColorStop(0, '#F8FAFC');
        bg.addColorStop(1, '#EEF2FF');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, cw, ch);

        // Browser bar header
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(0, 0, cw, 38);
        ['#F87171', '#FBBF24', '#34D399'].forEach((c, i) => {
          ctx.fillStyle = c;
          ctx.beginPath();
          ctx.arc(22 + i * 18, 19, 5, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#94A3B8';
        ctx.font = '600 13px system-ui, sans-serif';
        ctx.fillText('brandpulse-ai-three.vercel.app', cw / 2 - 100, 23);

        // Contain-fit authentic screenshot beneath chrome bar
        const availH = ch - 38;
        const pad = 18;
        const maxW = cw - pad * 2;
        const maxH = availH - pad * 2;
        const ir = (img.naturalWidth || 16) / (img.naturalHeight || 9);
        let dw = maxW;
        let dh = dw / ir;
        if (dh > maxH) {
          dh = maxH;
          dw = dh * ir;
        }
        const dx = (cw - dw) / 2;
        const dy = 38 + (availH - dh) / 2;

        ctx.save();
        ctx.shadowColor = 'rgba(15, 23, 42, 0.12)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 8;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(dx, dy, dw, dh);
        ctx.restore();
        ctx.drawImage(img, dx, dy, dw, dh);

        canvasTex.needsUpdate = true;
      };
      img.onerror = () => {
        if (!cancelled) setUseStaticLaptop(true);
      };
      img.src = imageSrc;
    }

    scene.add(new THREE.AmbientLight(0xffffff, 1.05));
    const key = new THREE.DirectionalLight(0xe0e7ff, 2.1);
    key.position.set(4, 6, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x42d9ff, 14, 15);
    rim.position.set(-4, 2, 2);
    scene.add(rim);
    const back = new THREE.PointLight(0x5271ff, 12, 15);
    back.position.set(3, 1, -2);
    scene.add(back);

    let openProgress = 0.0;
    let inView = false;
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.12 }
    );
    io.observe(container);

    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetMouse.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      targetMouse.x = 0;
      targetMouse.y = 0;
    };
    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        fitCameraForAspect(camera, w, h);
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!inView || document.visibilityState !== 'visible') return;

      openProgress += (1 - openProgress) * 0.06;
      lidPivot.rotation.x = THREE.MathUtils.lerp(1.0, -0.14, openProgress);

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;

      root.rotation.y = -0.1 + currentMouse.x * 0.18;
      root.rotation.x = 0.04 + currentMouse.y * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      baseGeo.dispose();
      kbGeo.dispose();
      tpGeo.dispose();
      lidGeo.dispose();
      screenGeo.dispose();
      bodyMat.dispose();
      edgeMat.dispose();
      kbMat.dispose();
      screenMat.dispose();
      canvasTex.dispose();
      renderer.dispose();
    };
  }, [useStaticLaptop, imageSrc, imageAlt]);

  if (useStaticLaptop) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Inspect ${imageAlt}`}
        className="group block w-full max-w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigoX-400"
      >
        <div className="mx-auto w-[96%] max-w-[600px]">
          {/* Lid / Screen */}
          <div className="overflow-hidden rounded-t-xl border border-slate-700/80 bg-[#0F172A] p-1.5 shadow-2xl sm:rounded-t-2xl sm:p-2">
            <div className="overflow-hidden rounded-lg bg-[#F8FAFC]">
              {/* Subtle browser bar */}
              <div className="flex items-center gap-1.5 bg-[#0F172A] px-2.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F87171]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#FBBF24]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                <span className="ml-2 truncate text-[9px] font-medium text-slate-400 sm:text-[10px]">
                  brandpulse-ai-three.vercel.app
                </span>
              </div>
              <div className="flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-[#F8FAFC] to-[#EEF2FF] p-1.5 sm:p-2">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  width="1280"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full rounded-sm object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
          {/* Keyboard base lip — strictly contained within 100% width */}
          <div className="mx-auto h-2.5 w-full rounded-b-xl bg-gradient-to-b from-slate-400 via-slate-600 to-slate-800 shadow-lg sm:h-3">
            <div className="mx-auto h-1 w-14 rounded-b-md bg-slate-900/50" />
          </div>
        </div>
      </button>
    );
  }

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label={`Open details for ${imageAlt}`}
      className="h-[260px] w-full max-w-full cursor-pointer sm:h-[310px] lg:h-[350px]"
    />
  );
}
