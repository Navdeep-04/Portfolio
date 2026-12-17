import { GraduationCap, Server, Layers, Lightbulb } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const HIGHLIGHTS = [
  {
    icon: Server,
    title: 'Backend & API Engineering',
    description:
      'Hands-on experience building and securing Node.js & Express.js services, optimizing Redis caching, and resolving API vulnerabilities.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Execution',
    description:
      'Capable of taking ideas from database schema design (MySQL / MongoDB) to responsive React frontends independently.',
  },
  {
    icon: Lightbulb,
    title: 'Problem-Solving Mindset',
    description:
      'Solved 200+ DSA problems with strong fundamentals in Data Structures, Algorithms, OOP, and Operating Systems.',
  },
];

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">01 / About Me</span>
          <h2 className="section__title">Engineering reliable software from the ground up</h2>
        </div>

        <div className="about__grid">
          <div className="about__text">
            <p>
              I am a <strong>B.Tech Information Technology</strong> graduate from{' '}
              <strong>{PROFILE.education.institution}</strong> ({PROFILE.education.period}, CGPA:{' '}
              {PROFILE.education.cgpa}) and an aspiring Software Developer focused on building
              scalable, maintainable, and user-friendly applications.
            </p>
            <p>
              During my <strong>Product Engineering Internship at Matrimony.com</strong>, I worked
              on production backend services, strengthened API security, resolved Redis TTL
              conflicts, and collaborated with experienced engineers to ship reliable features.
            </p>
            <p>
              I enjoy learning new technologies, writing clean code, and solving real-world
              engineering problems—whether that&apos;s designing RESTful APIs, structuring
              relational/NoSQL databases, or crafting intuitive interfaces.
            </p>

            <div className="education-card">
              <div className="education-card__icon">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="education-card__degree">{PROFILE.education.degree}</h3>
                <p className="education-card__school">
                  {PROFILE.education.institution} &bull; {PROFILE.education.period} &bull; CGPA:{' '}
                  {PROFILE.education.cgpa}
                </p>
                <div className="timeline__tech" style={{ marginTop: '10px' }}>
                  {PROFILE.education.coursework.map((course) => (
                    <span key={course} className="tech-chip">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="about__highlights">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="highlight-card">
                  <div className="highlight-card__icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="highlight-card__title">{item.title}</h3>
                    <p className="highlight-card__desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
