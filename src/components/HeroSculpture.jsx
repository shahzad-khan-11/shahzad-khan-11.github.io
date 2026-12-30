import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Custom branded Three.js 3D sculpture of the interlocking SK monogram.
 * Features brushed titanium + indigo/cyan metallic materials, RoomEnvironment
 * reflections, gentle orbiting rings, pointer parallax, tab visibility &
 * viewport intersection pausing, and graceful static fallback.
 */
export function HeroSculpture({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    const isDark = theme === 'dark';
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.25 : 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Helper to map SVG coords (0..120, y-down) to centered 3D coords
    const toShape = (points) => {
      const shape = new THREE.Shape();
      points.forEach(([x, y], i) => {
        const sx = (x - 60) * 0.036;
        const sy = (60 - y) * 0.036;
        if (i === 0) shape.moveTo(sx, sy);
        else shape.lineTo(sx, sy);
      });
      shape.closePath();
      return shape;
    };

    const extrudeOpts = {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.042,
      bevelSegments: 4,
      curveSegments: 8,
    };

    // Metallic titanium material
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xdbe4f0 : 0x334155,
      metalness: 0.92,
      roughness: 0.22,
      envMapIntensity: isDark ? 1.35 : 1.0,
    });

    // Deep indigo + electric sheen material
    const indigoMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x6366f1 : 0x4f46e5,
      emissive: isDark ? 0x312e81 : 0x3730a3,
      emissiveIntensity: isDark ? 0.35 : 0.12,
      metalness: 0.85,
      roughness: 0.18,
      envMapIntensity: 1.45,
    });

    // Cyan highlight material for notch/detail
    const cyanMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x22d3ee : 0x0891b2,
      emissive: isDark ? 0x0e7490 : 0x0e7490,
      emissiveIntensity: isDark ? 0.42 : 0.15,
      metalness: 0.88,
      roughness: 0.16,
      envMapIntensity: 1.5,
    });

    const geometries = [];
    const addBlade = (pts, mat, zOffset = 0, depthOverride = null) => {
      const geo = new THREE.ExtrudeGeometry(
        toShape(pts),
        depthOverride ? { ...extrudeOpts, depth: depthOverride } : extrudeOpts
      );
      geo.center();
      const bbox = new THREE.Box3().setFromPoints(
        pts.map(([x, y]) => new THREE.Vector3((x - 60) * 0.036, (60 - y) * 0.036, 0))
      );
      const center = new THREE.Vector3();
      bbox.getCenter(center);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(center.x, center.y, zOffset);
      rootGroup.add(mesh);
      geometries.push(geo);
      return mesh;
    };

    // Interlocking SK Monogram blades (matching public/branding/sk-logo.svg)
    addBlade(
      [
        [57, 20],
        [32, 20],
        [15, 37],
        [37, 59],
        [51, 45],
        [36, 30.5],
        [50.5, 30.5],
        [63, 18],
      ],
      indigoMat,
      0.06
    );
    addBlade(
      [
        [15, 37],
        [46, 68],
        [31.5, 82.5],
        [17, 82.5],
        [9, 94.5],
        [39.5, 94.5],
        [59, 75],
        [28, 44],
      ],
      titaniumMat,
      -0.04
    );
    addBlade(
      [
        [52, 57.5],
        [63.5, 46],
        [63.5, 61.5],
        [52, 73],
      ],
      cyanMat,
      0.12,
      0.38
    );
    addBlade(
      [
        [66, 20],
        [77.5, 14],
        [77.5, 100],
        [66, 106],
      ],
      titaniumMat,
      0.0
    );
    addBlade(
      [
        [77.5, 57.5],
        [109, 22],
        [94.5, 22],
        [77.5, 41.5],
      ],
      titaniumMat,
      0.08
    );
    addBlade(
      [
        [77.5, 60.5],
        [109.5, 98],
        [93.5, 98],
        [77.5, 78.5],
      ],
      indigoMat,
      0.05
    );

    // Subtle precision orbital halo rings framing the sculpture
    const ringGeo1 = new THREE.TorusGeometry(2.38, 0.014, 16, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x6366f1 : 0x4f46e5,
      transparent: true,
      opacity: isDark ? 0.5 : 0.34,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = Math.PI * 0.14;
    rootGroup.add(ring1);
    geometries.push(ringGeo1);

    const ringGeo2 = new THREE.TorusGeometry(2.74, 0.01, 12, 128);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: isDark ? 0x22d3ee : 0x0891b2,
      transparent: true,
      opacity: isDark ? 0.4 : 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.34;
    ring2.rotation.z = Math.PI * 0.18;
    rootGroup.add(ring2);
    geometries.push(ringGeo2);

    // Subtle floating accent orbs along orbit
    const nodeGeo = new THREE.SphereGeometry(0.052, 16, 16);
    const node1 = new THREE.Mesh(nodeGeo, cyanMat);
    node1.position.set(2.38, 0, 0);
    ring1.add(node1);
    const node2 = new THREE.Mesh(nodeGeo, indigoMat);
    node2.position.set(-2.74, 0, 0);
    ring2.add(node2);
    geometries.push(nodeGeo);

    // Studio directional + rim lighting
    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 2.4 : 2.1);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x22d3ee, isDark ? 26 : 16, 18);
    cyanRim.position.set(-4.5, 2.2, 3);
    scene.add(cyanRim);

    const violetRim = new THREE.PointLight(0x8b5cf6, isDark ? 24 : 14, 18);
    violetRim.position.set(4, -2.8, 2.5);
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

    if (!prefersReduced && isFine) {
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

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderOnce = () => {
      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        rootGroup.rotation.y = Math.sin(t * 0.45) * 0.34 + pointer.x * 0.38;
        rootGroup.rotation.x = Math.cos(t * 0.32) * 0.12 + pointer.y * 0.24;
        rootGroup.position.y = Math.sin(t * 0.85) * 0.12;

        ring1.rotation.z += 0.0038;
        ring2.rotation.y -= 0.0028;
      } else {
        rootGroup.rotation.y = 0.22;
        rootGroup.rotation.x = -0.1;
      }
      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      renderOnce();
    } else {
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        if (!inView || document.visibilityState !== 'visible') return;
        renderOnce();
      };
      animate();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      geometries.forEach((g) => g.dispose());
      titaniumMat.dispose();
      indigoMat.dispose();
      cyanMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [theme]);

  if (fallback) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <img
          src={theme === 'dark' ? '/branding/sk-logo-dark.svg' : '/branding/sk-logo-light.svg'}
          alt="SK monogram"
          className="h-52 w-52 object-contain drop-shadow-2xl"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D SK monogram sculpture"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
