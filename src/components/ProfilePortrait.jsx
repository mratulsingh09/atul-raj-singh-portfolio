import { useState } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import './ProfilePortrait.css';

/**
 * Renders the user's real photograph from `public/profile.jpg` when present.
 * If no photo has been placed yet, renders a stylized crimson-lit studio
 * silhouette frame without fabricating a fake face.
 */
export default function ProfilePortrait({ variant = 'hero' }) {
  const [imageStatus, setImageStatus] = useState('loading');

  return (
    <div className={`portrait portrait--${variant}`}>
      <div className="portrait__aura" aria-hidden="true" />
      <div className="portrait__ring" aria-hidden="true" />

      {imageStatus !== 'error' && (
        <img
          src={variant === 'about' ? PROFILE_DATA.aboutPhotoUrl : PROFILE_DATA.photoUrl}
          alt={`${PROFILE_DATA.name} — ${PROFILE_DATA.roleTitle}`}
          className={`portrait__img ${imageStatus === 'loaded' ? 'portrait__img--visible' : ''}`}
          onLoad={() => setImageStatus('loaded')}
          onError={() => setImageStatus('error')}
        />
      )}

      {imageStatus !== 'loaded' && (
        <div className="portrait__fallback" aria-label="Profile photograph slot">
          <svg
            viewBox="0 0 320 380"
            className="portrait__silhouette"
            role="img"
            aria-label="Atul Raj Singh profile frame"
          >
            <defs>
              <radialGradient id={`rim-${variant}`} cx="50%" cy="32%" r="60%">
                <stop offset="0%" stopColor="rgba(255, 30, 66, 0.55)" />
                <stop offset="55%" stopColor="rgba(165, 14, 46, 0.22)" />
                <stop offset="100%" stopColor="rgba(10, 4, 6, 0)" />
              </radialGradient>
              <linearGradient id={`body-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e0810" />
                <stop offset="100%" stopColor="#090306" />
              </linearGradient>
            </defs>
            <circle cx="160" cy="145" r="135" fill={`url(#rim-${variant})`} />
            <circle
              cx="160"
              cy="126"
              r="52"
              fill={`url(#body-${variant})`}
              stroke="rgba(255, 46, 126, 0.55)"
              strokeWidth="2"
            />
            <path
              d="M52 365C56 266 102 218 160 218C218 218 264 266 268 365"
              fill={`url(#body-${variant})`}
              stroke="rgba(255, 30, 66, 0.5)"
              strokeWidth="2"
            />
          </svg>
          <div className="portrait__fallback-badge">
            <span className="portrait__fallback-monogram">{PROFILE_DATA.monogram}</span>
            <span className="portrait__fallback-hint">Add photo: public/profile.jpg</span>
          </div>
        </div>
      )}

      <div className="portrait__vignette" aria-hidden="true" />
    </div>
  );
}
