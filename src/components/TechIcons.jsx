/**
 * Clean custom SVG brand marks for Atul Raj Singh's 7 core technologies.
 */
export function TechBrandIcon({ name }) {
  switch (name) {
    case 'HTML':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M9 6L11.8 37.5L24 41.5L36.2 37.5L39 6H9Z" stroke="#ff5733" strokeWidth="2.4" fill="rgba(255,87,51,0.12)" />
          <path d="M16 15H32L31.4 20.5H20L20.5 25H30.8L29.8 33L24 34.8L18.2 33L17.8 29" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'CSS':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M9 6L11.8 37.5L24 41.5L36.2 37.5L39 6H9Z" stroke="#38bdf8" strokeWidth="2.4" fill="rgba(56,189,248,0.12)" />
          <path d="M16 15H32L23 22H31L29.8 33L24 34.8L18.2 33L17.8 29" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="7" stroke="#facc15" strokeWidth="2.4" fill="rgba(250,204,21,0.12)" />
          <path d="M21 20V31C21 33 19.6 34 17.8 34C16.5 34 15.6 33.4 15 32.4" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M32 22.2C31.2 20.9 29.8 20.3 28.4 20.3C26.5 20.3 25.3 21.3 25.3 22.8C25.3 24.4 26.6 25 28.8 25.8C31.1 26.6 32.4 27.5 32.4 29.7C32.4 32 30.7 33.6 28.2 33.6C26.1 33.6 24.7 32.6 24 31.2" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'React.js':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="3.4" fill="#22d3ee" />
          <ellipse cx="24" cy="24" rx="17" ry="6.8" stroke="#22d3ee" strokeWidth="2.1" />
          <ellipse cx="24" cy="24" rx="17" ry="6.8" transform="rotate(60 24 24)" stroke="#22d3ee" strokeWidth="2.1" />
          <ellipse cx="24" cy="24" rx="17" ry="6.8" transform="rotate(120 24 24)" stroke="#22d3ee" strokeWidth="2.1" />
        </svg>
      );
    case 'Bootstrap':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="9" stroke="#a855f7" strokeWidth="2.4" fill="rgba(168,85,247,0.14)" />
          <path
            d="M19 16H26.2C28.8 16 30.5 17.4 30.5 19.6C30.5 21.3 29.4 22.6 27.6 23.1C29.9 23.5 31.3 25.1 31.3 27.3C31.3 30 29.2 31.6 26.1 31.6H19V16Z"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M19 23.4H26.2" stroke="#ffffff" strokeWidth="2.2" />
        </svg>
      );
    case 'PHP':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <ellipse cx="24" cy="24" rx="18" ry="11.5" stroke="#818cf8" strokeWidth="2.4" fill="rgba(129,140,248,0.13)" />
          <path d="M13 28V20H16.5C18 20 19 20.9 19 22.4C19 23.9 18 24.8 16.5 24.8H13" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 20V28M22 24H26.5M26.5 20V28" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <path d="M30 28V20H33.5C35 20 36 20.9 36 22.4C36 23.9 35 24.8 33.5 24.8H30" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'MySQL':
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <ellipse cx="24" cy="14" rx="13" ry="5" stroke="#fb923c" strokeWidth="2.2" fill="rgba(251,146,60,0.14)" />
          <path d="M11 14V24C11 26.8 16.8 29 24 29C31.2 29 37 26.8 37 24V14" stroke="#fb923c" strokeWidth="2.2" />
          <path d="M11 24V34C11 36.8 16.8 39 24 39C31.2 39 37 36.8 37 34V24" stroke="#ffffff" strokeWidth="2.1" />
        </svg>
      );
  }
}

export function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
