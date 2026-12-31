import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'projects', label: 'PROJECTS' },
  { id: 'github', label: 'GITHUB' },
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ['hero', ...NAV_LINKS.map((link) => link.id)];
      const scrollMarker = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'navbar-wrapper--scrolled' : ''}`}>
      <nav className="navbar" aria-label="Primary navigation">
        <a href="#hero" className="navbar__brand" aria-label="Atul Raj Singh Home">
          <span className="navbar__logo-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <path
                d="M18 3L32 10.5V25.5L18 33L4 25.5V10.5L18 3Z"
                stroke="url(#arsGrad)"
                strokeWidth="2.2"
              />
              <path
                d="M12.5 23.5L18 11.5L23.5 23.5M14.5 19.5H21.5"
                stroke="#ffffff"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="arsGrad" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ff1e42" />
                  <stop offset="1" stopColor="#ff2e7e" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="navbar__brand-text">
            {PROFILE_DATA.monogram}
            <span className="navbar__brand-dot">.</span>
          </span>
        </a>

        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar__link ${activeSection === link.id ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <a href="#contact" className="navbar__cta">
            LET&apos;S TALK
          </a>
          <button
            type="button"
            className="navbar__mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div className={`navbar__drawer ${mobileOpen ? 'navbar__drawer--open' : ''}`}>
        <ul className="navbar__drawer-links">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`navbar__drawer-link ${activeSection === link.id ? 'navbar__drawer-link--active' : ''}`}
                onClick={handleNavClick}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn-primary navbar__drawer-cta" onClick={handleNavClick}>
          LET&apos;S TALK
        </a>
      </div>
    </header>
  );
}
