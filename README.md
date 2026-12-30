# Shahzad Khan — Personal Portfolio

A clean, modern, and honest personal portfolio for **Shahzad Khan**, a BCA undergraduate (2024–2027) at Amity University, Patna.

Built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, **Three.js** (custom GLSL shader wave background, sculptural transparent blue glass ribbon behind the hero portrait, and interactive 3D laptop showcase), and **Lucide React Icons**.

---

## Local Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

---

## Key Features

- **GLSL Shader Wave Background** — Layered animated waves (`#030712`, `#070B1D`, `#254EDA`, `#6366F1`, `#7C3AED`, `#22D3EE`) with gentle cyan light trails, cursor-reactive soft lighting, subtle grain, and darker text reading areas. Pauses automatically when the tab is hidden or under `prefers-reduced-motion`.
- **Floating Liquid Glass Navbar** — Compact (`max 72px` desktop), glossy reflections, smooth scroll-based sizing, active section pill, `More` dropdown (`Achievements`, `Certifications`, `Services`, `Languages`), theme toggle animation, and Resume download button.
- **Hero Section** — Balanced 55% / 45% composition (`1250px` max width), unmodified transparent `profile.png` (`max 340×435` desktop, `280px` tablet, `220px` mobile), sculptural Three.js transparent blue glass ribbon + translucent **SK** monogram layered behind the portrait, and verified social icons (`GitHub`, `LinkedIn`, `Email`, `Fiverr`).
- **Beyond the Code (About)** — Compact `about.png` glass frame (`max 240×295` desktop), concise biography, academic details (2024–2027, CGPA 7.72), and expandable `Languages & Soft Skills` panel.
- **Skills & Technologies** — Compact 4-group layout (`Programming`, `Web Development`, `Databases`, `Tools`) plus understated line for `Canva, Microsoft Office and Data Entry.`
- **Selected Work** — Featured Three.js 3D laptop mockup for **BrandPulse AI** plus 3-column interactive cards for the remaining projects, modal details, and fullscreen screenshot viewer.
- **Achievements & Certifications** — Metallic trophy highlight for ET-AI Hackathon 2026 Phase 2 Semi-Finalist, plus 10 real certifications grouped by **Google**, **HackerRank**, and **Training** with carousel and `View All Certificates` toggle.
- **Animated Education Timeline** — Scroll-progressing pathway covering BCA, ADCA, Class XII, and Class X.
- **How I Can Help (Services)** — Compact 2×2 grid with realistic scope and inquiry prefill.
- **Let's Connect (Contact)** — Floating-label frosted glass form with EmailJS readiness and genuine `mailto:` fallback.

---

## Missing Assets & Optional Details to Add

- [ ] **Optional Background Video**: No local video files exist in `public/videos/`, so the site uses a real-time procedural Three.js GLSL shader background (flowing silk waves, volumetric aurora, cyan light trails, and subtle particles). To use a video instead, add seamless muted loops at `public/videos/background.webm` and `public/videos/background.mp4` and swap the background component.
- [ ] **Resume PDF**: Place your actual PDF at `public/resume/Shahzad-Khan-Resume.pdf` (currently opens the printable resume summary modal).
- [ ] **Live Project Screenshots**: Replace the illustrative SVG previews inside:
  - `public/images/projects/brandpulse/`
  - `public/images/projects/smart-waste/`
  - `public/images/projects/downtime-tracker/`
  - `public/images/projects/ewaste-finder/`
- [ ] **Certificate Documents / Images**: Add PDFs/images inside `public/images/certificates/` and fill in `previewImage`, `verifyUrl`, or `downloadUrl` in `src/data/portfolioData.js`.
- [ ] **ADCA Details**: Add institution, duration, passing year, and grade in `src/data/portfolioData.js` if you want them displayed.
- [ ] **Live / GitHub URLs** for Smart Waste Management System, Public Service Downtime Tracker, and E-Waste Drop-Off Finder (when published).
- [ ] **EmailJS Environment Variables** (optional for direct form sending without opening email app): Copy `.env.example` to `.env` and fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.
- [ ] **Optional Image Compression**: `profile.png` (`1.2 MB`) and `about.png` (`1.4 MB`) work cleanly as-is; converting to lossless/high-quality WebP will reduce load times further on mobile networks.

---

## Deployment (Vercel)

`vercel.json` is preconfigured for Vite SPA routing and security headers. Push to GitHub, import into Vercel, add `VITE_EMAILJS_*` environment variables if desired, and deploy.
