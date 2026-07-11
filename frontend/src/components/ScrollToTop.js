import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let frameId;

    if (hash) {
      frameId = window.requestAnimationFrame(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));

        if (target) {
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
