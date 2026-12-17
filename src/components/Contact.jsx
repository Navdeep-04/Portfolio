import { useState } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">06 / Contact</span>
          <h2 className="section__title">Let&apos;s build something together</h2>
          <p className="section__subtitle">
            I&apos;m actively looking for Fresher Software Developer, Full Stack Developer, and
            Backend Developer roles. If you&apos;re hiring or want to discuss an opportunity,
            reach out anytime.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact-link-card contact-link-card--copy">
              <a href={`mailto:${PROFILE.email}`} className="contact-link-card__main">
                <span className="contact-link-card__icon">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact-link-card__label">Email</span>
                  <span className="contact-link-card__value">{PROFILE.email}</span>
                </div>
              </a>
              <button
                type="button"
                className="icon-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span className="contact-link-card__icon">
                <Linkedin size={18} />
              </span>
              <div>
                <span className="contact-link-card__label">LinkedIn</span>
                <span className="contact-link-card__value">linkedin.com/in/navdeep-s</span>
              </div>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link-card"
            >
              <span className="contact-link-card__icon">
                <Github size={18} />
              </span>
              <div>
                <span className="contact-link-card__label">GitHub</span>
                <span className="contact-link-card__value">github.com/Navdeep-04</span>
              </div>
            </a>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about the role or project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn--primary">
              <Send size={16} />
              <span>Send Message</span>
            </button>

            {submitted && (
              <p className="form-success" role="status">
                <CheckCircle2 size={16} />
                <span>
                  Your email client has been opened with your message. Looking forward to
                  connecting!
                </span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
