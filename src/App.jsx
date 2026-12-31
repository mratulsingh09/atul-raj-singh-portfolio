import { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import Projects from './components/Projects';
import GitHubSection from './components/GitHubSection';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  useScrollReveal(introDone);

  return (
    <>
      {!introDone && <Preloader onComplete={() => setIntroDone(true)} />}

      <ParticleBackground />
      <div className="bg-grid-overlay" aria-hidden="true" />
      <div className="bg-vignette" aria-hidden="true" />

      <div className="app-shell">
        <Navbar />
        <main>
          <Hero />
          <StatsStrip />
          <Projects />
          <GitHubSection />
          <About />
          <Experience />
          <Education />
          <Skills />
          <Contact />
        </main>
      </div>
    </>
  );
}
