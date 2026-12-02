import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_DATA, PROFILE_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './TechIcons';
import './Contact.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 2000);
    } catch {
      setCopiedKey('');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setStatus('sent');
    setFormState({ name: '', email: '', message: '' });
    window.setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <>
      <section id="contact" className="section contact">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-eyebrow">START A CONVERSATION</span>
            <h2 className="section-title">
              CONTACT<span className="dot">.</span>
            </h2>
            <p className="section-subtitle">
              {CONTACT_DATA.availability}. Reach out directly via email, phone, GitHub, or LinkedIn.
            </p>
          </div>

          <div className="contact__grid">
            <div className="contact__channels reveal reveal-delay-1">
              <div className="glass-card contact-card">
                <div className="contact-card__left">
                  <span className="contact-card__icon">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact-card__label">EMAIL</span>
                    <a href={`mailto:${CONTACT_DATA.email}`} className="contact-card__value">
                      {CONTACT_DATA.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="contact-card__action"
                  onClick={() => handleCopy(CONTACT_DATA.email, 'email')}
                  aria-label="Copy email address"
                >
                  {copiedKey === 'email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <div className="glass-card contact-card">
                <div className="contact-card__left">
                  <span className="contact-card__icon">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact-card__label">PHONE</span>
                    <a href={`tel:${CONTACT_DATA.phone.replace(/\s+/g, '')}`} className="contact-card__value">
                      {CONTACT_DATA.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="contact-card__action"
                  onClick={() => handleCopy(CONTACT_DATA.phone, 'phone')}
                  aria-label="Copy phone number"
                >
                  {copiedKey === 'phone' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <div className="glass-card contact-card">
                <div className="contact-card__left">
                  <span className="contact-card__icon">
                    <GitHubIcon size={18} />
                  </span>
                  <div>
                    <span className="contact-card__label">GITHUB</span>
                    <p className="contact-card__value">{CONTACT_DATA.githubLabel}</p>
                  </div>
                </div>
                <a
                  href={CONTACT_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card__action"
                  aria-label="Open GitHub profile"
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              <div className="glass-card contact-card">
                <div className="contact-card__left">
                  <span className="contact-card__icon">
                    <LinkedInIcon size={18} />
                  </span>
                  <div>
                    <span className="contact-card__label">LINKEDIN</span>
                    <p className="contact-card__value">{CONTACT_DATA.linkedinLabel}</p>
                  </div>
                </div>
                <a
                  href={CONTACT_DATA.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-card__action"
                  aria-label="Open LinkedIn profile"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>

            <form
              className="glass-card contact-form reveal reveal-delay-2"
              onSubmit={handleSubmit}
            >
              <div className="contact-form__top">
                <div className="contact-form__sender">
                  <Mail size={16} className="contact-form__top-icon" />
                  <span>{CONTACT_DATA.email}</span>
                </div>
                <button
                  type="button"
                  className="contact-form__copy-pill"
                  onClick={() => handleCopy(CONTACT_DATA.email, 'form-email')}
                >
                  {copiedKey === 'form-email' ? 'COPIED' : 'COPY EMAIL'}
                </button>
              </div>

              <div className="contact-form__row">
                <label className="contact-field">
                  <span className="contact-field__label">YOUR NAME</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter your name"
                    value={formState.name}
                    onChange={handleChange}
                    className="contact-field__input"
                  />
                </label>

                <label className="contact-field">
                  <span className="contact-field__label">YOUR EMAIL</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your.email@example.com"
                    value={formState.email}
                    onChange={handleChange}
                    className="contact-field__input"
                  />
                </label>
              </div>

              <label className="contact-field">
                <span className="contact-field__label">MESSAGE &amp; PROJECT SCOPE</span>
                <textarea
                  name="message"
                  rows="5"
                  required
                  placeholder="Tell me about your idea, internship opportunity, or web project..."
                  value={formState.message}
                  onChange={handleChange}
                  className="contact-field__input contact-field__textarea"
                />
              </label>

              <div className="contact-form__footer">
                <button type="submit" className="btn-primary contact-form__submit">
                  <Send size={15} />
                  <span>Send Message</span>
                </button>

                {status === 'sent' && (
                  <p className="contact-form__success" role="status">
                    Message prepared! Connect a backend endpoint or mailto handler when deploying.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <span className="footer__logo">
              {PROFILE_DATA.monogram}
              <span className="dot">.</span>
            </span>
            <p className="footer__copy">
              &copy; {CURRENT_YEAR} {PROFILE_DATA.name}. Crafted with React &amp; Vite.
            </p>
          </div>

          <div className="footer__links">
            <a href="#projects">PROJECTS</a>
            <a href="#about">ABOUT</a>
            <a href="#experience">EXPERIENCE</a>
            <a href="#education">EDUCATION</a>
            <a href="#skills">SKILLS</a>
            <a href="#contact">CONTACT</a>
          </div>
        </div>
      </footer>
    </>
  );
}
