import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">05 / Achievements &amp; Certifications</span>
          <h2 className="section__title">Milestones &amp; verified credentials</h2>
        </div>

        <div className="achievements__grid">
          {ACHIEVEMENTS.map((item) => (
            <div key={item.title} className="achievement-card">
              <div className="achievement-card__top">
                <span className="achievement-card__icon">
                  <Award size={18} />
                </span>
                <span className="achievement-card__badge">{item.badge}</span>
              </div>
              <h3 className="achievement-card__title">{item.title}</h3>
              <p className="achievement-card__subtitle">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
