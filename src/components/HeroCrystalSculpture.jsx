import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Floating abstract twisted smoky-crystal sculpture positioned behind the Hero portrait.
 * - Uses MeshPhysicalMaterial with realistic transmission, reflections & silver/blue rim lights
 * - Zero atomic rings, zero thick plastic ribbons, zero neon glare
 * - Automatically falls back to a lightweight animated CSS ambient glow on mobile / reduced-motion / WebGL loss
 */
export function HeroCrystalSculpture({ theme = 'dark', motionEnabled = true }) {
  const containerRef = useRef(null);
  const themeRef = useRef(theme);
  const motionRef = useRef(motionEnabled);
  const [fallback, setFallback] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.innerWidth < 768 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      Boolean(navigator.connection?.saveData)
    );
  });

  themeRef.current = theme;
  motionRef.current = motionEnabled;

  useEffect(() => {
    const check = () => {
      const mobileOrReduced =
        window.innerWidth < 768 ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        Boolean(navigator.connection?.saveData);
      setFallback(mobileOrReduced);
    };
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (fallback) return undefined;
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
      setFallback(true);
      return undefined;
    }

    const w = Math.max(container.clientWidth || 440, 200);
    const h = Math.max(container.clientHeight || 440, 200);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = themeRef.current === 'dark' ? 1.1 : 1.0;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 30);
    camera.position.set(0, 0, 5.4);

    // Twisted smoky crystal glass sculpture (elegant trefoil knot form)
    const geo = new THREE.TorusKnotGeometry(1.12, 0.23, 96, 20, 2, 3);
    const mat = new THREE.MeshPhysicalMaterial({
      color: themeRef.current === 'dark' ? 0x1e293b : 0xcbd5e1,
      emissive: themeRef.current === 'dark' ? 0x101830 : 0x3b82f6,
      emissiveIntensity: themeRef.current === 'dark' ? 0.16 : 0.04,
      metalness: 0.22,
      roughness: 0.14,
      transmission: 0.68,
      thickness: 0.85,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.45,
      iridescenceIOR: 1.38,
      transparent: true,
      opacity: themeRef.current === 'dark' ? 0.72 : 0.44,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(1.06, 1.06, 0.78);
    scene.add(mesh);

    // Subtle metallic silver & blue/violet rim lighting
    const key = new THREE.DirectionalLight(0xe2e8f0, 1.9);
    key.position.set(3.5, 4, 4.5);
    scene.add(key);

    const blueRim = new THREE.PointLight(0x6366f1, 14, 14);
    blueRim.position.set(-3.2, 2.2, 2.4);
    scene.add(blueRim);

    const cyanRim = new THREE.PointLight(0x38bdf8, 11, 14);
    cyanRim.position.set(3.2, -1.8, 2.2);
    scene.add(cyanRim);

    const violetBack = new THREE.PointLight(0x7c3aed, 9, 12);
    violetBack.position.set(0, 1.2, -2.6);
    scene.add(violetBack);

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
    if (isFine) {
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
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    });
    ro.observe(container);

    const syncTheme = () => {
      const dark = themeRef.current === 'dark';
      mat.color.setHex(dark ? 0x1e293b : 0xcbd5e1);
      mat.emissive.setHex(dark ? 0x101830 : 0x3b82f6);
      mat.emissiveIntensity = dark ? 0.16 : 0.04;
      mat.opacity = dark ? 0.72 : 0.44;
      blueRim.intensity = dark ? 14 : 7;
      cyanRim.intensity = dark ? 11 : 6;
      violetBack.intensity = dark ? 9 : 4;
      renderer.toneMappingExposure = dark ? 1.1 : 1.0;
    };

    let lastNow = performance.now();
    let elapsed = 0;
    let lastTheme = themeRef.current;
    let rafId = 0;

    const renderOnce = () => {
      syncTheme();
      renderer.render(scene, camera);
    };

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      if (!inView || document.visibilityState !== 'visible') return;
      if (!motionRef.current && themeRef.current === lastTheme) return;

      lastTheme = themeRef.current;
      syncTheme();

      if (motionRef.current) {
        elapsed += dt;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        mesh.rotation.y = elapsed * 0.18 + pointer.x * 0.28;
        mesh.rotation.x = 0.28 + Math.sin(elapsed * 0.25) * 0.12 + pointer.y * 0.16;
        mesh.position.y = Math.sin(elapsed * 0.6) * 0.08;
      }

      renderer.render(scene, camera);
    };

    renderOnce();
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      geo.dispose();
      mat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [fallback]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(99,102,241,0.22),rgba(56,189,248,0.1)_48%,transparent_72%)] blur-2xl"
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
