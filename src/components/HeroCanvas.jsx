import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Lightweight, theme-aware interactive Three.js 3D geometric object.
 * Gracefully falls back to a refined static CSS emblem when WebGL is unavailable
 * or when prefers-reduced-motion is enabled.
 */
export function HeroCanvas({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    const isDark = theme === 'dark';
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const group = new THREE.Group();
    scene.add(group);

    // Inner faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x0d1b3e : 0x2563eb,
      emissive: isDark ? 0x1d4ed8 : 0x3b82f6,
      emissiveIntensity: isDark ? 0.35 : 0.15,
      roughness: 0.25,
      metalness: 0.65,
      transparent: true,
      opacity: isDark ? 0.52 : 0.22,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Geodesic wireframe shell
    const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x38bdf8 : 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.58 : 0.42,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // Outer orbital rings
    const ringGeo1 = new THREE.TorusGeometry(1.92, 0.015, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x8b5cf6 : 0x7c3aed,
      transparent: true,
      opacity: isDark ? 0.72 : 0.5,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.22, 0.011, 12, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x22d3ee : 0x0891b2,
      transparent: true,
      opacity: isDark ? 0.55 : 0.4,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.3;
    ring2.rotation.z = Math.PI * 0.22;
    group.add(ring2);

    // Lightweight orbiting node particles
    const particleCount = 68;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const r = 1.65 + (i % 7) * 0.16;
      const theta = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const phi = Math.PI * (1 + Math.sqrt(5)) * i;
      positions[i * 3] = r * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = r * Math.cos(theta);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: isDark ? 0x60a5fa : 0x2563eb,
      size: 0.058,
      transparent: true,
      opacity: isDark ? 0.85 : 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    group.add(particles);

    // Lights for crisp metallic facets
    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.7 : 0.9);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x3b82f6, isDark ? 28 : 18, 25);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8b5cf6, isDark ? 22 : 14, 25);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    if (!prefersReduced) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      container.addEventListener('pointerleave', handlePointerLeave);
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const renderFrame = () => {
      if (!prefersReduced) {
        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;

        group.rotation.y += 0.0045;
        group.rotation.x += (pointer.y * 0.28 - group.rotation.x) * 0.04;
        group.rotation.z += (-pointer.x * 0.16 - group.rotation.z) * 0.04;

        ring1.rotation.z += 0.004;
        ring2.rotation.y -= 0.003;
        coreMesh.rotation.y -= 0.006;
        particles.rotation.y += 0.0018;
      } else {
        group.rotation.x = 0.25;
        group.rotation.y = 0.55;
      }
      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      renderFrame();
    } else {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        renderFrame();
      };
      animate();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [theme]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="relative mx-auto flex h-64 w-64 items-center justify-center rounded-full border border-electric-500/30 bg-gradient-to-br from-electric-500/15 via-violetx-500/15 to-cyanx-500/15"
      >
        <div className="h-44 w-44 rounded-full border border-dashed border-cyanx-400/40" />
        <div className="absolute h-28 w-28 rotate-45 rounded-2xl border border-violetx-400/50 bg-electric-500/10" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
