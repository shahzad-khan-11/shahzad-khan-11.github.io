import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Elegant transparent 3D glass orbital sculpture framing the hero portrait
 * with realistic reflections, subtle refraction, and soft rim lighting.
 */
export function HeroGlassRibbon({ theme = 'dark', motionEnabled = true }) {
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
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        Boolean(navigator.connection?.saveData));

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

    const isDark = themeRef.current === 'dark';
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.2 : 1.04;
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

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(0, 0.05, 6.8);

    const group = new THREE.Group();
    scene.add(group);

    // Translucent refractive glass material
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x6ea8ff : 0x5271ff,
      emissive: isDark ? 0x1e2d6b : 0x3b82f6,
      emissiveIntensity: isDark ? 0.18 : 0.05,
      roughness: 0.07,
      metalness: 0.1,
      transmission: 0.82,
      thickness: 0.35,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.68,
      iridescenceIOR: 1.36,
      transparent: true,
      opacity: isDark ? 0.56 : 0.34,
    });

    const ringSpecs = [
      { r: 1.92, tube: 0.036, rx: Math.PI * 0.38, ry: Math.PI * 0.14, rz: 0.1 },
      { r: 2.24, tube: 0.022, rx: -Math.PI * 0.34, ry: -Math.PI * 0.18, rz: -0.2 },
      { r: 1.62, tube: 0.016, rx: Math.PI * 0.48, ry: Math.PI * 0.28, rz: 0.4 },
    ];

    const rings = [];
    const disposables = [];

    ringSpecs.forEach((s) => {
      const geo = new THREE.TorusGeometry(s.r, s.tube, 16, 96);
      const mesh = new THREE.Mesh(geo, glassMat);
      mesh.rotation.set(s.rx, s.ry, s.rz);
      group.add(mesh);
      rings.push(mesh);
      disposables.push(geo);
    });

    // Tiny luminous orbiting beads
    const beadGeo = new THREE.SphereGeometry(0.048, 16, 16);
    const cyanMat = new THREE.MeshBasicMaterial({ color: isDark ? 0x42d9ff : 0x0284c7 });
    const violetMat = new THREE.MeshBasicMaterial({ color: isDark ? 0x8b5cf6 : 0x6366f1 });
    disposables.push(beadGeo);

    const b1 = new THREE.Mesh(beadGeo, cyanMat);
    b1.position.set(1.92, 0, 0);
    rings[0].add(b1);

    const b2 = new THREE.Mesh(beadGeo, violetMat);
    b2.position.set(-2.24, 0, 0);
    rings[1].add(b2);

    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 2.1 : 1.7);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x42d9ff, isDark ? 18 : 10, 16);
    cyanRim.position.set(-3.8, 1.8, 3);
    scene.add(cyanRim);

    const violetRim = new THREE.PointLight(0x8b5cf6, isDark ? 18 : 10, 16);
    violetRim.position.set(3.4, -2.0, 2.5);
    scene.add(violetRim);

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
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    let rafId = 0;
    const syncThemeColors = () => {
      const darkNow = themeRef.current === 'dark';
      glassMat.color.setHex(darkNow ? 0x6ea8ff : 0x5271ff);
      glassMat.emissive.setHex(darkNow ? 0x1e2d6b : 0x3b82f6);
      glassMat.emissiveIntensity = darkNow ? 0.18 : 0.05;
      glassMat.opacity = darkNow ? 0.56 : 0.34;
      cyanMat.color.setHex(darkNow ? 0x42d9ff : 0x0284c7);
      violetMat.color.setHex(darkNow ? 0x8b5cf6 : 0x6366f1);
      keyLight.intensity = darkNow ? 2.1 : 1.7;
      cyanRim.intensity = darkNow ? 18 : 10;
      violetRim.intensity = darkNow ? 18 : 10;
      renderer.toneMappingExposure = darkNow ? 1.2 : 1.04;
    };

    const renderFrame = () => {
      syncThemeColors();
      if (!prefersReduced && motionRef.current) {
        pointer.x += (pointer.tx - pointer.x) * 0.045;
        pointer.y += (pointer.ty - pointer.y) * 0.045;

        rings[0].rotation.z += 0.0032;
        rings[1].rotation.z -= 0.0024;
        rings[2].rotation.z += 0.0018;
        group.rotation.y = pointer.x * 0.24;
        group.rotation.x = pointer.y * 0.14;
      }
      renderer.render(scene, camera);
    };

    let lastTheme = themeRef.current;
    if (prefersReduced) {
      renderFrame();
    } else {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        if (!inView || document.visibilityState !== 'visible') return;
        if (!motionRef.current && themeRef.current === lastTheme) return;
        lastTheme = themeRef.current;
        renderFrame();
      };
      renderFrame();
      animate();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      disposables.forEach((d) => d.dispose());
      glassMat.dispose();
      cyanMat.dispose();
      violetMat.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full border border-[#5271FF]/25 bg-gradient-to-tr from-[#5271FF]/18 via-[#8B5CF6]/14 to-[#42D9FF]/16 blur-2xl"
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
