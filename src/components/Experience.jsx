import { Briefcase, Terminal } from 'lucide-react';
import { EXPERIENCE_DATA, PROFILE_DATA } from '../data/portfolioData';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">INDUSTRY &amp; MOMENTUM</span>
          <h2 className="section-title">
            EXPERIENCE<span className="dot">.</span>
          </h2>
          <p className="section-subtitle">
            Hands-on internship engineering experience alongside current focus areas in DSA and
            university browser tooling.
          </p>
        </div>

        <div className="experience__grid">
          <div className="experience__main">
            {EXPERIENCE_DATA.map((item) => (
              <article key={item.number} className="glass-card experience-card reveal reveal-delay-1">
                <div className="experience-card__top">
                  <div className="experience-card__role-wrap">
                    <span className="experience-card__icon">
                      <Briefcase size={18} />
                    </span>
                    <div>
                      <h3 className="experience-card__role">{item.role}</h3>
                      <p className="experience-card__company">{item.company}</p>
                    </div>
                  </div>
                  <span className="experience-card__duration">{item.duration}</span>
                </div>

                <p className="experience-card__desc">{item.description}</p>

                <ul className="experience-card__bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="experience-card__stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="experience-card__tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="glass-card working-now-card reveal reveal-delay-2">
            <div className="working-now-card__head">
              <span className="working-now-card__icon">
                <Terminal size={18} />
              </span>
              <div>
                <span className="working-now-card__eyebrow">ACTIVE FOCUS</span>
                <h3 className="working-now-card__title">Currently Working On</h3>
              </div>
            </div>

            <ul className="working-now-card__list">
              {PROFILE_DATA.currentlyWorkingOn.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
