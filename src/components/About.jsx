import { GraduationCap, Layers } from 'lucide-react';
import { PROFILE_DATA, TECH_STACK } from '../data/portfolioData';
import ProfilePortrait from './ProfilePortrait';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">GET TO KNOW ME</span>
          <h2 className="section-title">
            ABOUT ME<span className="dot">.</span>
          </h2>
        </div>

        <div className="about__grid">
          <div className="about__content reveal reveal-delay-1">
            <p className="about__bio">{PROFILE_DATA.aboutBio}</p>

            <div className="about__stack-block">
              <div className="about__sublabel">
                <Layers size={14} />
                <span>CORE STACK</span>
              </div>
              <div className="about__pills">
                {TECH_STACK.map((tech) => (
                  <span key={tech.name} className="about__pill">
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="about__cards">
              {PROFILE_DATA.aboutHighlightCards.map((card) => (
                <div key={card.label} className="glass-card about__info-card">
                  <div className="about__card-head">
                    <GraduationCap size={16} className="about__card-icon" />
                    <span className="about__card-label">{card.label}</span>
                  </div>
                  <h3 className="about__card-title">{card.title}</h3>
                  <p className="about__card-sub">{card.subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about__portrait-col reveal reveal-delay-2">
            <div className="glass-card about__portrait-card">
              <div className="about__portrait-frame">
                <ProfilePortrait variant="about" />
              </div>
              <div className="about__portrait-meta">
                <div>
                  <h3 className="about__portrait-name">{PROFILE_DATA.name}</h3>
                  <p className="about__portrait-role">{PROFILE_DATA.roleTitle}</p>
                </div>
                <span className="about__portrait-tag">KLU CSE &apos;29</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
