import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">03 / Experience</span>
          <h2 className="section__title">Practical industry experience</h2>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((exp) => (
            <article key={`${exp.company}-${exp.role}`} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true">
                <Briefcase size={16} />
              </div>

              <div className="timeline__card">
                <div className="timeline__top">
                  <div>
                    <h3 className="timeline__role">{exp.role}</h3>
                    <p className="timeline__company">{exp.company}</p>
                  </div>
                  <div className="timeline__meta">
                    <span>
                      <Calendar size={14} />
                      {exp.period}
                    </span>
                    <span>
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="timeline__list">
                  {exp.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="timeline__tech">
                  {exp.tech.map((item) => (
                    <span key={item} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
