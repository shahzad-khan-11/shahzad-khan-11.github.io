import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Refined Linear / Vercel / Apple-inspired dark procedural WebGL shader:
 * - 85-90% deep obsidian darkness (#030508 / #070B14)
 * - Thin animated 3D topographic contour lines drifting continuously
 * - Very subtle edge- and corner-concentrated indigo (#6366F1) & cyan (#38BDF8) aurora
 * - Slowly floating microscopic particles
 * - Gentle mouse-reactive illumination
 * - Central reading zone stays calmly dark for razor-sharp contrast
 */
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uDark;
  uniform float uMotion;
  uniform float uIsMobile;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.92;
      a *= 0.5;
    }
    return v;
  }

  float microParticle(vec2 uv, float scale, float speed, float seed, float density) {
    vec2 p = uv * scale;
    p.y -= uTime * speed;
    p.x += sin(uTime * 0.14 + p.y * 0.4) * 0.22;
    vec2 id = floor(p);
    vec2 f = fract(p) - 0.5;
    float r = hash(id + seed);
    if (r < density) return 0.0;
    vec2 off = (vec2(hash(id + seed + 11.3), hash(id + seed + 29.7)) - 0.5) * 0.65;
    float d = length(f - off);
    float twinkle = 0.4 + 0.6 * sin(uTime * (1.2 + r * 1.8) + r * 32.0);
    return smoothstep(0.055, 0.0, d) * twinkle;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    float t = uTime * (uMotion > 0.5 ? 1.0 : 0.0);

    // Exact refined palette
    vec3 cPrimary   = vec3(0.012, 0.020, 0.031); // #030508
    vec3 cSecondary = vec3(0.027, 0.043, 0.078); // #070B14
    vec3 cIndigo    = vec3(0.388, 0.400, 0.945); // #6366F1
    vec3 cCyan      = vec3(0.220, 0.741, 0.973); // #38BDF8
    vec3 cSlate     = vec3(0.380, 0.455, 0.580); // cool graphite contour tint

    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    // Deep vertical atmospheric gradient (#030508 -> #070B14)
    vec3 col = mix(cPrimary, cSecondary, smoothstep(-0.55, 0.55, p.y));

    // Edge & corner concentration mask so central reading zone stays dark
    float centerDist = length((uv - vec2(0.46, 0.52)) * vec2(1.05, 1.15));
    float edgeMask = smoothstep(0.22, 0.78, centerDist);

    // 1. Thin animated 3D topographic contour lines
    vec2 topoUv = vec2(p.x * 1.35 + t * 0.045, p.y * 1.55 - t * 0.03 + uScroll * 0.28);
    float n1 = fbm(topoUv);
    float n2 = fbm(topoUv * 1.15 + n1 * 0.9 + vec2(-t * 0.03, t * 0.025));
    float elevation = n2 * 5.8 + sin(p.x * 1.6 + t * 0.28) * 0.32 + cos(p.y * 1.9 - t * 0.22) * 0.25;
    float frac = abs(fract(elevation) - 0.5);
    float fw = fwidth(elevation) * 1.15;
    float majorLine = 1.0 - smoothstep(0.012, 0.012 + fw + 0.028, frac);

    // Secondary finer contour wave
    float fineElev = (n1 * 4.2 + p.y * 1.6 + sin(p.x * 2.1 - t * 0.34) * 0.28);
    float fineFrac = abs(fract(fineElev) - 0.5);
    float fineLine = 1.0 - smoothstep(0.008, 0.008 + fw + 0.02, fineFrac);

    // Brighten contour lines gently near edges & corners; whisper-subtle in center
    float lineMask = mix(0.26, 1.0, edgeMask);
    vec3 contourColor = mix(cSlate, cIndigo, smoothstep(0.3, 0.85, n1));
    contourColor = mix(contourColor, cCyan, smoothstep(0.62, 0.96, n2) * 0.55);
    col += contourColor * majorLine * 0.145 * lineMask;
    col += cSlate * fineLine * 0.055 * lineMask;

    // 2. Very subtle edge-lit moving aurora (corners & margins only)
    float a1 = fbm(vec2(uv.x * 1.6 + t * 0.08, uv.y * 1.3 - t * 0.06 + uScroll * 0.2));
    float cornerTL = exp(-length((uv - vec2(0.04, 0.94)) * vec2(1.0, 1.25)) * 2.35);
    float cornerBR = exp(-length((uv - vec2(0.95, 0.10)) * vec2(1.0, 1.2)) * 2.25);
    float cornerTR = exp(-length((uv - vec2(0.86, 0.82)) * vec2(0.95, 1.15)) * 2.6);

    col += cIndigo * cornerTL * (0.08 + 0.08 * a1);
    col += cCyan   * cornerBR * (0.05 + 0.06 * smoothstep(0.3, 0.9, a1));
    col += mix(cIndigo, cCyan, 0.35) * cornerTR * (0.06 + 0.05 * a1);

    // 3. Slowly floating microscopic particles (subtle, restrained)
    float dens = uIsMobile > 0.5 ? 0.945 : 0.92;
    float sp1 = microParticle(vec2(uv.x * aspect, uv.y), 11.0, 0.075, 2.3, dens);
    float sp2 = microParticle(vec2(uv.x * aspect, uv.y), 17.0, 0.048, 8.9, dens + 0.02);
    float partMask = mix(0.28, 1.0, edgeMask);
    col += mix(cCyan, vec3(0.9, 0.94, 1.0), 0.55) * (sp1 * 0.28 + sp2 * 0.18) * partMask;

    // 4. Gentle mouse-reactive illumination (understated Linear-style flashlight)
    vec2 mDelta = (uv - uMouse) * vec2(aspect, 1.0);
    float mGlow = exp(-dot(mDelta, mDelta) * 5.2);
    col += mix(cIndigo, cCyan, 0.35) * mGlow * 0.065;
    // Slight crisp contour lift right under the soft mouse glow
    col += cCyan * majorLine * mGlow * 0.14;

    // Soft micro-grain prevents 8-bit banding in ultra-dark obsidian tones
    col += (hash(gl_FragCoord.xy + fract(t * 0.05) * 60.0) - 0.5) * 0.011;

    // Keep dark obsidian truly dark (85-90% visual darkness)
    col = clamp(col, vec3(0.0), vec3(0.45));

    // Minimalist light theme counterpart
    vec3 lightBase = vec3(0.973, 0.980, 0.992); // #F8FAFC
    vec3 lightCol = lightBase;
    lightCol -= vec3(0.055, 0.045, 0.015) * majorLine * lineMask;
    lightCol = mix(lightCol, vec3(0.90, 0.93, 0.99), (cornerTL + cornerTR) * 0.22);
    lightCol = mix(lightCol, vec3(0.88, 0.96, 0.99), cornerBR * 0.22);

    gl_FragColor = vec4(mix(lightCol, col, uDark), 1.0);
  }
`;

export function ShaderWaveBackground({ theme = 'dark', motionEnabled = true }) {
  const containerRef = useRef(null);
  const themeRef = useRef(theme);
  const motionRef = useRef(motionEnabled);
  const [fallback, setFallback] = useState(false);

  themeRef.current = theme;
  motionRef.current = motionEnabled;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'low-power',
        stencil: false,
        depth: false,
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    const getQuality = (w) => {
      const mobile = w < 768;
      const dpr = mobile ? 0.8 : Math.min(window.devicePixelRatio || 1, 1.5);
      return { mobile, dpr };
    };

    const q0 = getQuality(window.innerWidth);
    renderer.setPixelRatio(q0.dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 3.5 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.75, 0.55) },
      uScroll: { value: 0 },
      uDark: { value: themeRef.current === 'dark' ? 1.0 : 0.0 },
      uMotion: { value: motionRef.current ? 1.0 : 0.0 },
      uIsMobile: { value: q0.mobile ? 1.0 : 0.0 },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
      extensions: { derivatives: true },
    });
    scene.add(new THREE.Mesh(geo, mat));

    const targetMouse = { x: 0.75, y: 0.55 };
    const isFine = window.matchMedia('(pointer: fine)').matches;

    const renderOnce = () => {
      uniforms.uDark.value = themeRef.current === 'dark' ? 1.0 : 0.0;
      uniforms.uMotion.value = motionRef.current ? 1.0 : 0.0;
      renderer.render(scene, camera);
    };

    const onPointerMove = (e) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };
    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      uniforms.uScroll.value = window.scrollY / maxScroll;
      if (!motionRef.current) renderOnce();
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const q = getQuality(w);
      renderer.setPixelRatio(q.dpr);
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
      uniforms.uIsMobile.value = q.mobile ? 1.0 : 0.0;
      if (!motionRef.current) renderOnce();
    };

    if (isFine) window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();

    let lastNow = performance.now();
    let elapsed = 3.5;
    let rafId = 0;

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      if (document.visibilityState !== 'visible') return;

      const tDark = themeRef.current === 'dark' ? 1.0 : 0.0;
      const tMotion = motionRef.current ? 1.0 : 0.0;
      const settling =
        Math.abs(tDark - uniforms.uDark.value) > 0.004 ||
        Math.abs(tMotion - uniforms.uMotion.value) > 0.004;

      if (!motionRef.current && !settling) return;

      uniforms.uDark.value += (tDark - uniforms.uDark.value) * 0.1;
      uniforms.uMotion.value += (tMotion - uniforms.uMotion.value) * 0.12;
      uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.045;
      uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.045;

      if (motionRef.current) {
        elapsed += dt;
        uniforms.uTime.value = elapsed;
      }

      renderer.render(scene, camera);
    };

    renderOnce();
    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="sk-css-aurora-fallback pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden"
      />
    );
  }

  return (
    <div
      id="sk-shader-bg"
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden"
    />
  );
}
