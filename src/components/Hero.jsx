import { ArrowRight, FileText, Github, Linkedin, Code2, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  return (
    <section id="home" className="hero section">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__status">
            <span className="status-dot" />
            <span>Open to Fresher SDE &amp; Full Stack Roles</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="accent">{PROFILE.name}</span>
          </h1>

          <p className="hero__role">{PROFILE.role}</p>

          <p className="hero__description">
            B.Tech IT graduate with <strong>Product Engineering</strong> internship experience at{' '}
            <strong>Matrimony.com</strong>. I build secure, scalable backend APIs and clean,
            responsive full-stack web applications—backed by 200+ DSA problems solved.
          </p>

          <div className="hero__cta">
            <button type="button" className="btn btn--primary" onClick={onOpenResume}>
              <FileText size={17} />
              <span>View Resume</span>
            </button>
            <a href="#contact" className="btn btn--secondary">
              <span>Contact Me</span>
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero__socials" aria-label="Social links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="GitHub Profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LeetCode Profile"
            >
              <Code2 size={16} />
              <span>LeetCode</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="social-pill"
              aria-label="Send Email"
            >
              <Mail size={16} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="dev-card">
            <div className="dev-card__header">
              <div className="dev-card__dots">
                <span />
                <span />
                <span />
              </div>
              <span className="dev-card__filename">developer.profile.js</span>
            </div>
            <div className="dev-card__body">
              <pre className="dev-card__code">
                <code>
                  <span className="code-kw">const</span>{' '}
                  <span className="code-var">engineer</span> = {'{\n'}
                  {'  '}name: <span className="code-str">&apos;Navdeep S&apos;</span>,{'\n'}
                  {'  '}role: <span className="code-str">&apos;Full Stack Developer&apos;</span>,{'\n'}
                  {'  '}education: <span className="code-str">&apos;B.Tech IT (8.23 CGPA)&apos;</span>,{'\n'}
                  {'  '}internship: <span className="code-str">&apos;Matrimony.com&apos;</span>,{'\n'}
                  {'  '}stack: [<span className="code-str">&apos;React&apos;</span>,{' '}
                  <span className="code-str">&apos;Node.js&apos;</span>,{' '}
                  <span className="code-str">&apos;Express&apos;</span>,{' '}
                  <span className="code-str">&apos;MySQL&apos;</span>],{'\n'}
                  {'  '}dsaSolved: <span className="code-num">200</span>+,{'\n'}
                  {'};'}
                </code>
              </pre>
            </div>
            <div className="dev-card__footer">
              <span className="dev-card__meta">
                <MapPin size={14} />
                {PROFILE.location}
              </span>
              <span className="dev-card__badge">Available Immediately</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
