import React, { useEffect, useState } from 'react';

/**
 * Calm, understated moving aurora background.
 * Pauses automatically when the tab is hidden or prefers-reduced-motion is set.
 */
export function AmbientBackground() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden ${
        visible ? '' : 'pause-animations'
      }`}
    >
      <div className="aurora-a absolute -left-[12%] -top-[16%] h-[36rem] w-[36rem] rounded-full bg-indigoX-500/10 blur-[140px] dark:bg-indigoX-500/14" />
      <div className="aurora-b absolute -right-[10%] top-[18%] h-[34rem] w-[34rem] rounded-full bg-violetX-500/8 blur-[140px] dark:bg-violetX-500/12" />
      <div className="aurora-a absolute bottom-[-16%] left-[28%] h-[30rem] w-[30rem] rounded-full bg-skyX-400/8 blur-[140px] dark:bg-skyX-400/10" />
    </div>
  );
}
