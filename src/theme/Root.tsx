import {useEffect, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';

/**
 * Wraps every page (Docusaurus "Root" component).
 * Adds the scroll progress bar at the top of the window
 * and a fixed "back to top" button (bottom right).
 */
function ScrollProgress(): ReactNode {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;

    // Browsers with scroll-driven animations draw the bar in CSS alone;
    // the others get the same effect from this script.
    const cssDriven = CSS.supports('animation-timeline: scroll()');
    let frame = 0;

    const update = () => {
      frame = 0;
      const {scrollTop, scrollHeight, clientHeight} = document.documentElement;
      const max = scrollHeight - clientHeight;
      const progress = max > 0 ? Math.min(1, scrollTop / max) : 0;
      bar.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
      if (!cssDriven) bar.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={barRef}
      className="scroll-progress"
      role="progressbar"
      aria-label={translate({id: 'header.progress', message: 'Reading progress'})}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    />
  );
}

function BackToTopButton(): ReactNode {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > 400);
    update();
    window.addEventListener('scroll', update, {passive: true});
    return () => window.removeEventListener('scroll', update);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top: 0, behavior: reduceMotion ? 'auto' : 'smooth'});
  };
  const label = translate({id: 'footer.backToTop', message: 'Back to top'});

  return (
    <button
      type="button"
      className={`back-to-top${shown ? ' back-to-top--shown' : ''}`}
      onClick={scrollToTop}
      aria-label={label}
      title={label}
      tabIndex={shown ? 0 : -1}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}

export default function Root({children}: {children: ReactNode}): ReactNode {
  return (
    <>
      <ScrollProgress />
      {children}
      <BackToTopButton />
    </>
  );
}
