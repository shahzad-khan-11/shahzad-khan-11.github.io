import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createSoftParticleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(224, 242, 254, 0.92)');
  grad.addColorStop(0.6, 'rgba(99, 102, 241, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Futuristic 3D holographic sphere composed of luminous particles connected by
 * delicate flowing constellation lines in electric blue, soft cyan, and violet.
 * - Adaptive particle counts based on screen width / hardware concurrency
 * - Perfectly centered & camera-fitted so the entire sphere is never clipped
 * - Pauses when offscreen, tab hidden, or motion disabled
 * - Graceful CSS fallback if WebGL is unavailable
 */
export function HeroHoloSphere({ theme = 'dark', motionEnabled = true }) {
  const containerRef = useRef(null);
  const themeRef = useRef(theme);
  const motionRef = useRef(motionEnabled);
  const [fallback, setFallback] = useState(false);

  themeRef.current = theme;
  motionRef.current = motionEnabled;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const lowSpec = (navigator.hardwareConcurrency || 4) <= 4 || Boolean(navigator.connection?.saveData);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    const fitCamera = (camera, w, h) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.72);
      camera.aspect = aspect;
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      // Sphere radius = 1.62; keep comfortable margin on both axes so it is NEVER clipped
      const fitH = (1.62 * 2.28) / (2 * Math.tan(fovRad / 2));
      const fitW = (1.62 * 2.28) / (2 * Math.tan(fovRad / 2) * aspect);
      camera.position.set(0, 0, Math.max(fitH, fitW, 5.4));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };

    const w = Math.max(container.clientWidth || 440, 200);
    const h = Math.max(container.clientHeight || 440, 200);
    renderer.setPixelRatio(isMobile ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 30);
    fitCamera(camera, w, h);

    const group = new THREE.Group();
    scene.add(group);

    // Palette: Electric Blue (#6366F1 / #3B82F6), Soft Cyan (#38BDF8), Violet (#A78BFA)
    const paletteDark = [
      new THREE.Color('#38BDF8'),
      new THREE.Color('#6366F1'),
      new THREE.Color('#A78BFA'),
      new THREE.Color('#3B82F6'),
    ];
    const paletteLight = [
      new THREE.Color('#0284C7'),
      new THREE.Color('#4F46E5'),
      new THREE.Color('#7C3AED'),
      new THREE.Color('#2563EB'),
    ];

    // Adaptive luminous particle cloud (outer Fibonacci shell + sparse inner dust)
    const outerCount = isMobile ? 520 : lowSpec ? 900 : 1500;
    const innerCount = isMobile ? 130 : lowSpec ? 240 : 420;
    const totalCount = outerCount + innerCount;

    const positions = new Float32Array(totalCount * 3);
    const basePositions = new Float32Array(totalCount * 3);
    const phases = new Float32Array(totalCount);
    const colorIndexes = new Uint8Array(totalCount);
    const colors = new Float32Array(totalCount * 3);

    const activePal = themeRef.current === 'dark' ? paletteDark : paletteLight;
    const radius = 1.62;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    // Outer Fibonacci sphere shell
    for (let i = 0; i < outerCount; i += 1) {
      const y = 1 - (i / Math.max(outerCount - 1, 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const jitter = 0.94 + Math.random() * 0.12;
      const x = Math.cos(theta) * rAtY * radius * jitter;
      const z = Math.sin(theta) * rAtY * radius * jitter;
      const py = y * radius * jitter;

      positions[i * 3] = x;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = z;
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = py;
      basePositions[i * 3 + 2] = z;
      phases[i] = Math.random() * Math.PI * 2;

      const cIdx = i % 4;
      colorIndexes[i] = cIdx;
      colors[i * 3] = activePal[cIdx].r;
      colors[i * 3 + 1] = activePal[cIdx].g;
      colors[i * 3 + 2] = activePal[cIdx].b;
    }

    // Inner holographic depth particles
    for (let j = 0; j < innerCount; j += 1) {
      const i = outerCount + j;
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const r = radius * (0.45 + Math.random() * 0.42);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;
      phases[i] = Math.random() * Math.PI * 2;

      const cIdx = j % 4;
      colorIndexes[i] = cIdx;
      colors[i * 3] = activePal[cIdx].r;
      colors[i * 3 + 1] = activePal[cIdx].g;
      colors[i * 3 + 2] = activePal[cIdx].b;
    }

    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTex = createSoftParticleTexture();
    const pointMat = new THREE.PointsMaterial({
      size: isMobile ? 0.055 : 0.052,
      map: particleTex || undefined,
      vertexColors: true,
      transparent: true,
      opacity: themeRef.current === 'dark' ? 0.88 : 0.62,
      depthWrite: false,
      blending: themeRef.current === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const pointsMesh = new THREE.Points(pointGeo, pointMat);
    group.add(pointsMesh);

    // Subtle flowing constellation line segments linking evenly sampled outer surface nodes
    const nodeCount = isMobile ? 95 : 150;
    const nodePositions = [];
    for (let i = 0; i < nodeCount; i += 1) {
      const y = 1 - (i / Math.max(nodeCount - 1, 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i * 1.1;
      nodePositions.push(
        new THREE.Vector3(
          Math.cos(theta) * rAtY * radius,
          y * radius,
          Math.sin(theta) * rAtY * radius
        )
      );
    }

    const lineVerts = [];
    const lineCols = [];
    const maxDist = isMobile ? 0.88 : 0.78;
    const maxDistSq = maxDist * maxDist;

    for (let i = 0; i < nodeCount; i += 1) {
      const a = nodePositions[i];
      let links = 0;
      for (let j = i + 1; j < nodeCount && links < 3; j += 1) {
        const b = nodePositions[j];
        const dSq = a.distanceToSquared(b);
        if (dSq < maxDistSq) {
          links += 1;
          lineVerts.push(a.x, a.y, a.z, b.x, b.y, b.z);
          const colA = activePal[i % 4];
          const colB = activePal[j % 4];
          lineCols.push(colA.r, colA.g, colA.b, colB.r, colB.g, colB.b);
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
    lineGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineCols, 3));

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: themeRef.current === 'dark' ? 0.24 : 0.16,
      depthWrite: false,
      blending: themeRef.current === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    group.add(linesMesh);

    // Subtle delicate equatorial wireframe latitude arcs for holographic sphere reading
    const arcGeo = new THREE.BufferGeometry();
    const arcVerts = [];
    const segs = 72;
    for (let i = 0; i < segs; i += 1) {
      const a1 = (i / segs) * Math.PI * 2;
      const a2 = ((i + 1) / segs) * Math.PI * 2;
      arcVerts.push(
        Math.cos(a1) * radius, 0, Math.sin(a1) * radius,
        Math.cos(a2) * radius, 0, Math.sin(a2) * radius
      );
    }
    arcGeo.setAttribute('position', new THREE.Float32BufferAttribute(arcVerts, 3));
    const arcMat = new THREE.LineBasicMaterial({
      color: themeRef.current === 'dark' ? 0x38bdf8 : 0x4f46e5,
      transparent: true,
      opacity: themeRef.current === 'dark' ? 0.14 : 0.1,
      depthWrite: false,
    });
    const eqRing = new THREE.LineSegments(arcGeo, arcMat);
    eqRing.rotation.x = 0.42;
    group.add(eqRing);

    const syncTheme = () => {
      const dark = themeRef.current === 'dark';
      const pal = dark ? paletteDark : paletteLight;
      const colAttr = pointGeo.getAttribute('color');
      for (let i = 0; i < totalCount; i += 1) {
        const c = pal[colorIndexes[i]];
        colAttr.array[i * 3] = c.r;
        colAttr.array[i * 3 + 1] = c.g;
        colAttr.array[i * 3 + 2] = c.b;
      }
      colAttr.needsUpdate = true;
      pointMat.opacity = dark ? 0.88 : 0.62;
      pointMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      lineMat.opacity = dark ? 0.24 : 0.16;
      lineMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      arcMat.color.setHex(dark ? 0x38bdf8 : 0x4f46e5);
      arcMat.opacity = dark ? 0.14 : 0.1;
    };

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    if (isFine && !prefersReduced) {
      window.addEventListener('pointermove', onMove, { passive: true });
      container.addEventListener('pointerleave', onLeave);
    }

    let inView = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nw = Math.max(entry.contentRect.width, 1);
        const nh = Math.max(entry.contentRect.height, 1);
        fitCamera(camera, nw, nh);
        renderer.setSize(nw, nh);
      }
    });
    ro.observe(container);

    let lastNow = performance.now();
    let elapsed = 0;
    let lastTheme = themeRef.current;
    let rafId = 0;
    const posAttr = pointGeo.getAttribute('position');

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      if (!inView || document.visibilityState !== 'visible') return;
      if (prefersReduced || (!motionRef.current && themeRef.current === lastTheme)) return;

      if (themeRef.current !== lastTheme) {
        lastTheme = themeRef.current;
        syncTheme();
      }

      if (motionRef.current) {
        elapsed += dt;
        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;

        group.rotation.y = elapsed * 0.14 + pointer.x * 0.3;
        group.rotation.x = 0.18 + Math.sin(elapsed * 0.22) * 0.08 + pointer.y * 0.18;
        eqRing.rotation.z = elapsed * 0.08;

        // Gentle organic radial breathing across particles (every 2nd particle on mobile for smoothness)
        const stride = isMobile ? 2 : 1;
        for (let i = 0; i < totalCount; i += stride) {
          const breathe = 1 + Math.sin(elapsed * 1.1 + phases[i]) * 0.025;
          posAttr.array[i * 3] = basePositions[i * 3] * breathe;
          posAttr.array[i * 3 + 1] = basePositions[i * 3 + 1] * breathe;
          posAttr.array[i * 3 + 2] = basePositions[i * 3 + 2] * breathe;
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    syncTheme();
    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      pointGeo.dispose();
      lineGeo.dispose();
      arcGeo.dispose();
      pointMat.dispose();
      lineMat.dispose();
      arcMat.dispose();
      if (particleTex) particleTex.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full border border-[#6366F1]/20 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),rgba(99,102,241,0.12)_48%,transparent_72%)]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full"
    />
  );
}
