import React, { createContext, useContext, useEffect, useState } from 'react';

const MotionContext = createContext({
  motionEnabled: true,
  toggleMotion: () => {},
});

const STORAGE_KEY = 'sk-motion';

function getInitialMotion() {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'on') return true;
    if (saved === 'off') return false;
  } catch {
    // ignore storage errors
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (navigator.connection?.saveData) return false;
  return true;
}

export function MotionProvider({ children }) {
  const [motionEnabled, setMotionEnabled] = useState(getInitialMotion);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', !motionEnabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, motionEnabled ? 'on' : 'off');
    } catch {
      // ignore
    }
  }, [motionEnabled]);

  const toggleMotion = () => setMotionEnabled((prev) => !prev);

  return (
    <MotionContext.Provider value={{ motionEnabled, toggleMotion }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPref() {
  return useContext(MotionContext);
}
