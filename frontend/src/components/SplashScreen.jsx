import React, { useEffect, useState } from 'react';

const SplashScreen = ({ onComplete }) => {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.style.overflow = 'hidden';

    const leaveTimer = window.setTimeout(() => setIsLeaving(true), reducedMotion ? 350 : 2700);
    const completeTimer = window.setTimeout(onComplete, reducedMotion ? 700 : 3400);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(completeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div
      className={`splash-screen ${isLeaving ? 'splash-screen-leaving' : ''}`}
      role="status"
      aria-label="Loading Prasadika AI"
    >
      <div className="splash-light" aria-hidden="true" />
      <div className="splash-frame" aria-hidden="true">
        <span className="splash-frame-corner splash-frame-tl" />
        <span className="splash-frame-corner splash-frame-tr" />
        <span className="splash-frame-corner splash-frame-bl" />
        <span className="splash-frame-corner splash-frame-br" />
      </div>

      <div className="splash-content">
        <div className="splash-emblem">
          <div className="splash-emblem-frame" aria-hidden="true" />
          <img
            src="/images/prasadika-splash-logo.png"
            alt="Prasadika AI"
            className="splash-logo"
          />
        </div>

        <div className="splash-divider" aria-hidden="true" />

        <div className="splash-copy">
          <h1 className="splash-name" aria-label="Prasadika AI">
            <span className="splash-name-brand">PRASADIKA</span>
            <span className="splash-name-ai">AI</span>
          </h1>
          <p className="splash-descriptor">Co-creating the future with AI</p>
          <div className="splash-loader" aria-hidden="true">
            <span />
          </div>
          <p className="splash-loading-label">Preparing experience</p>
        </div>
      </div>

      <div className="splash-meta" aria-hidden="true">
        <span>PRASADIKA AI</span>
        <span>EST. 2026</span>
      </div>
    </div>
  );
};

export default SplashScreen;
