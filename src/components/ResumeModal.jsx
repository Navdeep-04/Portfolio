import { useEffect } from 'react';
import { X, Printer, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <div>
            <h2 className="modal__title">NAVDEEP S — Resume</h2>
            <p className="modal__subtitle">Software Developer</p>
          </div>
          <div className="modal__actions">
            <button type="button" className="btn btn--secondary btn--sm" onClick={() => window.print()}>
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close resume preview">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal__body resume-sheet">
          <div className="resume-sheet__top">
            <div>
              <h3>NAVDEEP S</h3>
              <p>Software Developer &bull; Chennai</p>
            </div>
            <div className="resume-sheet__contact">
              <a href={`mailto:${PROFILE.email}`}>
                <Mail size={14} /> {PROFILE.email}
              </a>
              <span>+91-63809 55581</span>
            </div>
          </div>

          <div className="resume-sheet__section">
            <h4>Summary</h4>
            <p>
              B.Tech graduate in Information Technology with 200+ DSA problems solved and hands-on
              experience building secure, scalable applications. Improved API security and caching
              at Matrimony.com and developed an AI-powered learning platform with reliable AI model
              fallback. Passionate about building reliable features and contributing to large-scale
              products.
            </p>
          </div>

          <div className="resume-sheet__section">
            <h4>Links</h4>
            <p>LinkedIn: /navdeep-s1 | GitHub: /Navdeep-04 | LeetCode: /Navdeep11</p>
          </div>

          <div className="resume-sheet__section">
            <h4>Internship</h4>
            <div className="resume-sheet__item">
              <div className="resume-sheet__item-head">
                <strong>MATRIMONY.COM | Product Engineering Intern | Chennai</strong>
                <span>Mar 2026 – Aug 2026 | 6 Months</span>
              </div>
              <ul>
                <li>
                  Worked on the BharatMatrimony and Community-Based Services backends, resolving
                  Redis TTL inconsistencies and application-level security vulnerabilities.
                </li>
                <li>
                  Optimized Redis cache key logic, reducing stale entries by 80%, and strengthened
                  API security by fixing data exposure issues.
                </li>
                <li>
                  Refined duplicate-detection logic in AI-based image validation, reducing
                  false-positive account blocks by 60%.
                </li>
                <li>
                  Developed a Node.js script to migrate verified profiles from temporary tables to
                  the permanent database.
                </li>
              </ul>
            </div>

            <div className="resume-sheet__item">
              <div className="resume-sheet__item-head">
                <strong>INFOSYS SPRINGBOARD | AI Intern | Remote</strong>
                <span>Oct 2024 – Dec 2024 | 2 Months</span>
              </div>
              <ul>
                <li>
                  Developed a LeNet-5 handwritten digit classifier using PyTorch, achieving 99.06%
                  accuracy on the MNIST dataset containing 70,000 images.
                </li>
                <li>
                  Benchmarked the model against MLP (98.04%) and CNN (98.07%) baselines, evaluating
                  performance using accuracy, precision, recall, and F1-score.
                </li>
              </ul>
            </div>
          </div>

          <div className="resume-sheet__section">
            <h4>Projects</h4>
            <div className="resume-sheet__item">
              <div className="resume-sheet__item-head">
                <strong>
                  LEARNMATE – AI{' '}
                  <a
                    href="https://learn-mate.vercel.app/welcome"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent"
                  >
                    [Link]
                  </a>
                </strong>
                <span>Sep 2026 – Nov 2026</span>
              </div>
              <ul>
                <li>
                  Developed an AI-powered learning platform using React, Node.js, MongoDB, and
                  Tailwind CSS, supporting document summaries and document-aware chat.
                </li>
                <li>
                  Implemented asynchronous PDF processing for files up to 10 MB using Multer,
                  pdf-parse, and overlapping text chunking.
                </li>
                <li>
                  Built a Gemini-to-Grok fallback mechanism with timeout handling, increasing
                  request success from 60% to 80% in failure testing.
                </li>
                <li>
                  Improved backend performance using Redis caching, reducing redundant API calls by
                  40%, and implemented per-user rate limiting.
                </li>
              </ul>
            </div>
          </div>

          <div className="resume-sheet__section">
            <h4>Skills</h4>
            <ul>
              <li>
                <strong>Languages:</strong> Java, Python, JavaScript, SQL, HTML/CSS
              </li>
              <li>
                <strong>Frameworks &amp; Libraries:</strong> Node.js, React, Express.js, REST APIs
              </li>
              <li>
                <strong>Databases &amp; Developer Tools:</strong> MySQL, MongoDB, Git, GitLab,
                Postman
              </li>
              <li>
                <strong>Coursework:</strong> Data Structures and Algorithms, Operating Systems,
                Object-Oriented Programming
              </li>
            </ul>
          </div>

          <div className="resume-sheet__section">
            <h4>Education</h4>
            <p>
              <strong>K. RAMAKRISHNAN COLLEGE OF ENGINEERING</strong> | B.Tech in Information
              Technology (2022 – 2026 | CGPA: 8.23)
            </p>
          </div>

          <div className="resume-sheet__section">
            <h4>Certifications</h4>
            <ul>
              <li>Azure Fundamentals (AZ-900) – Microsoft Certified</li>
              <li>Cloud Computing – NPTEL</li>
              <li>Full-Stack Development Training – Wipro</li>
              <li>Data Science – IBM</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
