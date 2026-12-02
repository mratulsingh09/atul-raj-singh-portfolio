import { STATS_DATA } from '../data/portfolioData';
import './StatsStrip.css';

export default function StatsStrip() {
  return (
    <section id="stats" className="stats-strip" aria-label="Portfolio summary highlights">
      <div className="container">
        <div className="stats-strip__grid glass-card reveal">
          {STATS_DATA.map((item) => (
            <div key={item.label} className="stats-strip__item">
              <div className="stats-strip__value">
                <span>{item.value}</span>
                <span className="stats-strip__suffix">{item.suffix}</span>
              </div>
              <p className="stats-strip__label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
