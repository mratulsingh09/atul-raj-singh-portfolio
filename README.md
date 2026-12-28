# Personal Portfolio — Atul Raj Singh

A modern, responsive developer portfolio built with **React 19** and **Vite 8**, showcasing projects, education, experience, skills, and a contact section with interactive particle effects and scroll-reveal animations.

---

## Key Features

- **Interactive Sections**: Dedicated `Hero`, `About`, `Skills`, `Experience`, `Projects`, `Education`, `StatsStrip`, and `Contact` components.
- **Visual Polish**: Custom `ParticleBackground`, `Preloader`, `ProfilePortrait`, and scroll-reveal hook (`useScrollReveal.js`).
- **Centralized Content**: All portfolio data is cleanly managed in `src/data/portfolioData.js`.
- **Fast Tooling**: Powered by Vite 8, React 19, `lucide-react` icons, and `oxlint` for fast linting.

---

## System Architecture

```mermaid
flowchart LR
    ENTRY["index.html & src/main.jsx"] --> APP["src/App.jsx"]
    APP --> DATA["src/data/portfolioData.js"]
    APP --> HOOK["src/hooks/useScrollReveal.js"]
    APP --> BG["ParticleBackground & Preloader"]
    APP --> NAV["Navbar"]
    APP --> SEC["Hero · About · StatsStrip · Skills<br/>Experience · Projects · Education · Contact"]
    SEC --> ICONS["TechIcons & lucide-react"]
    SEC --> ASSETS["public/ & src/assets/"]
```

---

## Project Structure

```text
atul-raj-singh-portfolio/
├── index.html                        # Root HTML shell
├── package.json                      # React 19, Vite 8, lucide-react, oxlint
├── vite.config.js                    # Vite build & dev server configuration
├── .oxlintrc.json                    # Oxlint rules
├── public/                           # Profile images, favicon, and SVG icons
└── src/
    ├── main.jsx                      # React entrypoint
    ├── App.jsx                       # Root layout & section composition
    ├── data/
    │   └── portfolioData.js          # Centralized projects, skills, and bio data
    ├── hooks/
    │   └── useScrollReveal.js        # IntersectionObserver scroll animations
    ├── styles/
    │   ├── global.css                # Global styles
    │   └── variables.css             # CSS custom properties & theme tokens
    └── components/
        ├── Navbar.jsx / .css         # Top navigation bar
        ├── Preloader.jsx / .css      # Initial loading screen
        ├── ParticleBackground.jsx    # Animated canvas background
        ├── Hero.jsx / .css           # Landing hero section
        ├── ProfilePortrait.jsx       # Portrait frame component
        ├── StatsStrip.jsx / .css     # Key metrics strip
        ├── About.jsx / .css          # About me section
        ├── Skills.jsx / .css         # Technical skills grid
        ├── Experience.jsx / .css     # Experience timeline
        ├── Projects.jsx / .css       # Featured projects showcase
        ├── Education.jsx / .css      # Academic background
        ├── Contact.jsx / .css        # Contact section
        └── TechIcons.jsx             # Custom technology SVG icons
```

---

## Run on Your Laptop (Windows PowerShell)

```powershell
npm install
npm run dev
```

### Build & Lint

```powershell
npm run lint
npm run build
npm run preview
```
