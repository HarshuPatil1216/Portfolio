import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
  ExternalLink,
  Info,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { profile, contact } = portfolioData;
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submissionNote, setSubmissionNote] = useState(null);
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(profile.email && profile.email.trim());
  const hasLinkedIn = Boolean(profile.links.linkedin && profile.links.linkedin.trim());

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submissionNote) {
      setSubmissionNote(null);
    }
  };

  const buildFormattedMessage = () =>
    [
      `Name: ${formData.name.trim()}`,
      `Reply-To Email: ${formData.email.trim()}`,
      `Subject: ${formData.subject.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmissionNote(null);
      return;
    }

    if (hasEmail) {
      const subjectEncoded = encodeURIComponent(formData.subject.trim());
      const bodyEncoded = encodeURIComponent(buildFormattedMessage());
      const mailtoUrl = `mailto:${profile.email.trim()}?subject=${subjectEncoded}&body=${bodyEncoded}`;

      window.location.href = mailtoUrl;

      setSubmissionNote({
        type: 'mailto',
        title: 'Opening your email app',
        text: `This portfolio uses client-side mailto submission until a backend email service is connected. Your draft has been prepared for ${profile.email.trim()}. If your email client did not open automatically, copy the message below.`,
      });
    } else {
      setSubmissionNote({
        type: 'config-needed',
        title: 'Destination email not configured yet',
        text: 'Your message passed validation! No email address is configured yet (avoiding placeholder addresses), so nothing was sent to a server. Add your email in src/data/portfolioData.js to enable mailto launch, or copy your formatted message below.',
      });
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-kicker">Get In Touch</span>
            <h2 className="section-title">{contact.heading}</h2>
            <p className="section-subtitle contact-info__subtitle">{contact.supportingText}</p>

            <div className="contact-cards">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card glass-card"
              >
                <div className="contact-link-card__icon">
                  <GitHubIcon size={20} />
                </div>
                <div className="contact-link-card__text">
                  <span className="contact-link-card__label">GitHub</span>
                  <span className="contact-link-card__value">github.com/HarshuPatil1216</span>
                </div>
                <ExternalLink size={16} className="contact-link-card__arrow" aria-hidden="true" />
              </a>

              {hasLinkedIn ? (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link-card glass-card"
                >
                  <div className="contact-link-card__icon">
                    <LinkedInIcon size={20} />
                  </div>
                  <div className="contact-link-card__text">
                    <span className="contact-link-card__label">LinkedIn</span>
                    <span className="contact-link-card__value">
                      linkedin.com/in/harshavardhan-patil-41846532a
                    </span>
                  </div>
                  <ExternalLink size={16} className="contact-link-card__arrow" aria-hidden="true" />
                </a>
              ) : (
                <div className="contact-link-card contact-link-card--placeholder glass-card">
                  <div className="contact-link-card__icon">
                    <LinkedInIcon size={20} />
                  </div>
                  <div className="contact-link-card__text">
                    <span className="contact-link-card__label">LinkedIn</span>
                    <span className="contact-link-card__value">
                      Configurable — add URL in portfolioData.js
                    </span>
                  </div>
                </div>
              )}

              {hasEmail ? (
                <a
                  href={`mailto:${profile.email.trim()}`}
                  className="contact-link-card glass-card"
                >
                  <div className="contact-link-card__icon">
                    <Mail size={20} />
                  </div>
                  <div className="contact-link-card__text">
                    <span className="contact-link-card__label">Email</span>
                    <span className="contact-link-card__value">{profile.email.trim()}</span>
                  </div>
                  <ExternalLink size={16} className="contact-link-card__arrow" aria-hidden="true" />
                </a>
              ) : (
                <div className="contact-link-card contact-link-card--placeholder glass-card">
                  <div className="contact-link-card__icon">
                    <Mail size={20} />
                  </div>
                  <div className="contact-link-card__text">
                    <span className="contact-link-card__label">Email</span>
                    <span className="contact-link-card__value">
                      Configurable — add email in portfolioData.js
                    </span>
                  </div>
                </div>
              )}

              <div className="contact-link-card contact-link-card--static glass-card">
                <div className="contact-link-card__icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-link-card__text">
                  <span className="contact-link-card__label">Location</span>
                  <span className="contact-link-card__value">{profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrap glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-form__head">
              <h3>Send a Message</h3>
              <p>
                <Info size={14} aria-hidden="true" />
                <span>
                  {hasEmail
                    ? 'Validated client-side and composed via your email app (mailto).'
                    : 'Validated client-side. Configure email in portfolioData.js to enable mailto launch.'}
                </span>
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="form-error" role="alert">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="form-error" role="alert">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship opportunity, collaboration, or question"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject && (
                  <span id="contact-subject-error" className="form-error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell me a little about the opportunity, project, or idea..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <span id="contact-message-error" className="form-error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn--primary form-submit">
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </div>

              {submissionNote && (
                <div
                  className={`form-notice ${
                    submissionNote.type === 'mailto' ? 'form-notice--info' : 'form-notice--warn'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="form-notice__body">
                    <strong>{submissionNote.title}</strong>
                    <p>{submissionNote.text}</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={handleCopyMessage}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
