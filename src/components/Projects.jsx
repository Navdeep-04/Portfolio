import { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = ['All', 'Full Stack', 'AI / ML'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'AI / ML') {
      return project.tech.some((t) => ['PyTorch', 'CNN', 'Gemini AI'].includes(t));
    }
    return project.tech.some((t) => ['React', 'Angular', 'Node.js'].includes(t));
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__header section__header--row">
          <div>
            <span className="section__eyebrow">04 / Projects</span>
            <h2 className="section__title">Selected full-stack &amp; AI projects</h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill ${activeFilter === filter ? 'filter-pill--active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          {filteredProjects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-card__media">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                />
              </div>

              <div className="project-card__body">
                {project.period && (
                  <span className="section__eyebrow" style={{ marginBottom: '6px' }}>
                    {project.period}
                  </span>
                )}
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tech">
                  {project.tech.map((item) => (
                    <span key={item} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--sm"
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      <ExternalLink size={15} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
