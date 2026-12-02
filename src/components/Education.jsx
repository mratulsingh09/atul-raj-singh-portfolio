import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">ACADEMIC JOURNEY</span>
          <h2 className="section-title">
            EDUCATION<span className="dot">.</span>
          </h2>
          <p className="section-subtitle">
            A structured computer engineering progression combining practical diploma foundations
            with ongoing B.Tech Computer Science Engineering studies.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline__spine" aria-hidden="true" />

          {EDUCATION_TIMELINE.map((item, idx) => (
            <div key={item.number} className={`timeline__item reveal reveal-delay-${idx + 1}`}>
              <div className="timeline__node" aria-hidden="true">
                <span>{item.number}</span>
              </div>

              <div className="glass-card timeline__card">
                <div className="timeline__card-top">
                  <span className="timeline__period">
                    <Calendar size={13} />
                    {item.period}
                  </span>
                  <span className="timeline__status">{item.status}</span>
                </div>

                <div className="timeline__heading">
                  <GraduationCap size={20} className="timeline__icon" />
                  <div>
                    <h3 className="timeline__degree">{item.degree}</h3>
                    <p className="timeline__institution">{item.institution}</p>
                  </div>
                </div>

                <p className="timeline__desc">{item.description}</p>

                <div className="timeline__tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="timeline__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
