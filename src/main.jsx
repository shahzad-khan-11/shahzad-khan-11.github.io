import React from 'react';
import ReactDOM from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import { MotionProvider, useMotionPref } from './context/MotionContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import './index.css';

function ConfiguredApp() {
  const { motionEnabled } = useMotionPref();
  return (
    <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
      <App />
    </MotionConfig>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <MotionProvider>
        <ConfiguredApp />
      </MotionProvider>
    </ThemeProvider>
  </React.StrictMode>
);
