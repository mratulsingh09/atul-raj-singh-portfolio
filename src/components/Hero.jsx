import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import ProfilePortrait from './ProfilePortrait';
import './Hero.css';

export default function Hero() {
  const roles = PROFILE_DATA.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && typedText.length < currentRole.length) {
      timeout = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 65);
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && typedText.length > 0) {
      timeout = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 38);
    } else {
      timeout = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 220);
    }

    return () => window.clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex, roles]);

  const handleHeroPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="hero" className="hero">
      <div className="hero__spotlight" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <Sparkles size={14} className="hero__eyebrow-icon" />
            <span>{PROFILE_DATA.eyebrow}</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-line">{PROFILE_DATA.firstName}</span>
            <span className="hero__title-line hero__title-line--accent">
              {PROFILE_DATA.lastName}
            </span>
          </h1>

          <div className="hero__typing-row" aria-live="polite">
            <span className="hero__typing-prefix">&gt;_</span>
            <span className="hero__typing-text">{typedText}</span>
            <span className="hero__cursor" aria-hidden="true" />
          </div>

          <p className="hero__description">{PROFILE_DATA.heroTagline}</p>

          <div className="hero__ctas">
            <a href="#projects" className="btn-primary">
              <span>EXPLORE MY WORK</span>
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-secondary">
              <span>GET IN TOUCH</span>
              <ArrowDownRight size={16} />
            </a>
          </div>
        </div>

        <div
          className="hero__visual"
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={resetTilt}
        >
          <div
            className="hero__portrait-stage"
            style={{
              transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            }}
          >
            <ProfilePortrait variant="hero" />
            <div className="hero__floating-chip">
              <span className="hero__chip-dot" />
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#stats" className="hero__scroll-hint" aria-label="Scroll down to portfolio highlights">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-label">SCROLL</span>
      </a>
    </section>
  );
}
