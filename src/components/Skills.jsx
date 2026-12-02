import { Code2, Database, Layout, Server } from 'lucide-react';
import { ADDITIONAL_TECH_TAGS, SKILL_CATEGORIES, TECH_STACK } from '../data/portfolioData';
import { TechBrandIcon } from './TechIcons';
import './Skills.css';

const CATEGORY_ICONS = {
  frontend: Code2,
  'ui-frameworks': Layout,
  backend: Server,
  database: Database,
};

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="section-eyebrow">CAPABILITIES &amp; TOOLING</span>
          <h2 className="section-title">
            TECHNICAL SKILLS<span className="dot">.</span>
          </h2>
          <p className="section-subtitle">
            End-to-end full stack proficiency from semantic interfaces and React components to
            server-side PHP workflows and relational MySQL schemas.
          </p>
        </div>

        <div className="skills__categories">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <div
                key={category.id}
                className={`glass-card skill-domain-card reveal reveal-delay-${(idx % 2) + 1}`}
              >
                <div className="skill-domain-card__icon">
                  <Icon size={20} />
                </div>
                <div className="skill-domain-card__content">
                  <h3 className="skill-domain-card__title">{category.title}</h3>
                  <p className="skill-domain-card__sub">{category.subtitle}</p>
                  <p className="skill-domain-card__desc">{category.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="tech-stack-block">
          <div className="tech-stack-block__header reveal">
            <span className="section-eyebrow">LANGUAGES &amp; FRAMEWORKS</span>
            <h3 className="tech-stack-block__title">
              MY TECH STACK<span className="dot">.</span>
            </h3>
          </div>

          <div className="tech-stack-grid">
            {TECH_STACK.map((tech, idx) => (
              <div
                key={tech.name}
                className={`glass-card tech-tile reveal reveal-delay-${(idx % 3) + 1}`}
                style={{ '--tile-accent': tech.accent }}
              >
                <div className="tech-tile__glow" aria-hidden="true" />
                <div className="tech-tile__icon">
                  <TechBrandIcon name={tech.name} />
                </div>
                <span className="tech-tile__name">{tech.name}</span>
                <span className="tech-tile__category">{tech.category}</span>
              </div>
            ))}
          </div>

          <div className="tech-ecosystem reveal">
            <span className="tech-ecosystem__label">EXTENDED ENGINEERING ECOSYSTEM</span>
            <div className="tech-ecosystem__pills">
              {ADDITIONAL_TECH_TAGS.map((tag) => (
                <span key={tag} className="tech-ecosystem__pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
