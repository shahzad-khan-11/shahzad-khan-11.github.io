import React, { useCallback, useEffect, useState } from 'react';
import { BackgroundVideo } from './components/BackgroundVideo.jsx';
import { CustomCursor } from './components/CustomCursor.jsx';
import { Navbar } from './components/Navbar.jsx';
import { PageLoader } from './components/PageLoader.jsx';
import { ScrollProgress } from './components/ScrollProgress.jsx';
import { useMotionPref } from './context/MotionContext.jsx';
import { useTheme } from './context/ThemeContext.jsx';
import { About } from './sections/About.jsx';
import { Achievements } from './sections/Achievements.jsx';
import { Certifications } from './sections/Certifications.jsx';
import { Contact } from './sections/Contact.jsx';
import { Education } from './sections/Education.jsx';
import { Experience } from './sections/Experience.jsx';
import { Footer } from './sections/Footer.jsx';
import { Hero } from './sections/Hero.jsx';
import { Projects } from './sections/Projects.jsx';
import { Services } from './sections/Services.jsx';
import { Skills } from './sections/Skills.jsx';
import { personalInfo } from './data/portfolioData.js';

export default function App() {
  const { theme } = useTheme();
  const { motionEnabled } = useMotionPref();
  const [extrasOpen, setExtrasOpen] = useState(false);
  const [replayToken, setReplayToken] = useState(0);

  // Purge any previously saved mute preference so welcome voice is always enabled by default
  useEffect(() => {
    try {
      window.localStorage.removeItem('sk-sound-muted');
    } catch {}
  }, []);
  const [prefillSubject, setPrefillSubject] = useState('');
  const [profileAvailable, setProfileAvailable] = useState(true);
  const [aboutAvailable, setAboutAvailable] = useState(true);

  useEffect(() => {
    let active = true;
    const hImg = new Image();
    hImg.onload = () => active && setProfileAvailable(true);
    hImg.onerror = () => active && setProfileAvailable(false);
    hImg.src = personalInfo.profileImage;

    const aImg = new Image();
    aImg.onload = () => active && setAboutAvailable(true);
    aImg.onerror = () => active && setAboutAvailable(false);
    aImg.src = personalInfo.aboutImage;

    return () => {
      active = false;
    };
  }, []);

  const handleServiceInquire = useCallback((serviceTitle) => {
    setPrefillSubject(serviceTitle);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleOpenLanguages = useCallback(() => {
    setExtrasOpen(true);
    const el = document.getElementById('languages-anchor');
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    setReplayToken((n) => n + 1);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[120] focus-visible:rounded-lg focus-visible:bg-indigoX-600 focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-white focus-visible:shadow-lg"
      >
        Skip to main content
      </a>

      <CustomCursor />
      <PageLoader replayToken={replayToken} />
      <ScrollProgress />

      {/* Continuous cinematic background (supports local video files when added, falls back to procedural WebGL aurora shader) */}
      <BackgroundVideo theme={theme} motionEnabled={motionEnabled} />

      <Navbar
        onOpenLanguages={handleOpenLanguages}
        onReplayIntro={handleReplayIntro}
      />

      <main id="main-content" className="relative z-[1]">
        <Hero profileAvailable={profileAvailable} />
        <About
          aboutAvailable={aboutAvailable}
          extrasOpen={extrasOpen}
          setExtrasOpen={setExtrasOpen}
        />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Certifications />
        <Education />
        <Services onInquire={handleServiceInquire} />
        <Contact prefillSubject={prefillSubject} />
      </main>

      <Footer />
    </div>
  );
}
