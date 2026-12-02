import { useEffect, useState } from 'react';
import { PRELOADER_DATA } from '../data/portfolioData';
import './Preloader.css';

/**
 * Cinematic 0-100 intro curtain inspired by the reference video's opening frame.
 */
export default function Preloader({ onComplete }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        setExiting(true);
        window.setTimeout(onComplete, 250);
      }, 250);
      return () => window.clearTimeout(timer);
    }

    let current = 0;
    const interval = window.setInterval(() => {
      const step = current < 65 ? 5 : current < 90 ? 4 : 3;
      current = Math.min(100, current + step);
      setProgress(current);

      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(onComplete, 550);
        }, 420);
      }
    }, 34);

    return () => window.clearInterval(interval);
  }, [onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 320);
  };

  return (
    <div className={`preloader ${exiting ? 'preloader--exit' : ''}`} role="status" aria-label="Loading portfolio">
      <div className="preloader__glow" aria-hidden="true" />

      <div className="preloader__top">
        <span className="preloader__counter">{String(progress).padStart(2, '0')}</span>
        <button type="button" className="preloader__skip" onClick={handleSkip}>
          SKIP INTRO
        </button>
      </div>

      <div className="preloader__center">
        <p className="preloader__statement">
          {PRELOADER_DATA.words.map((word, idx) => (
            <span
              key={word.text + idx}
              className={`preloader__word ${word.highlight ? 'preloader__word--accent' : ''}`}
              style={{ animationDelay: `${idx * 75}ms` }}
            >
              {word.text}
            </span>
          ))}
        </p>
      </div>

      <div className="preloader__progress-track" aria-hidden="true">
        <div className="preloader__progress-bar" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
