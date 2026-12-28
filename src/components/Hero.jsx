import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero({ resumeStatus, onResumeMissingClick }) {
  const { profile } = portfolioData;
  const [photoError, setPhotoError] = useState(false);
  const isResumeAvailable = resumeStatus === 'available';
  const hasLinkedIn = Boolean(profile.links.linkedin && profile.links.linkedin.trim());
  const hasEmail = Boolean(profile.email && profile.email.trim());
  const showPhoto = Boolean(profile.photo) && !photoError;

  return (
    <section id="home" className="hero section">
      <div className="container hero__grid">
        <div className="hero__content">
          <motion.div
            className="hero__availability"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.04}
          >
            <span className="availability-dot" aria-hidden="true" />
            <span>{profile.availabilityText}</span>
          </motion.div>

          <motion.p
            className="hero__greeting"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            {profile.hero.greeting}
          </motion.p>

          <motion.h1
            className="hero__headline"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.16}
          >
            Building Intelligent Solutions with{' '}
            <span className="text-gradient">AI &amp; Technology.</span>
          </motion.h1>

          <motion.p
            className="hero__supporting"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
          >
            {profile.hero.supportingText}
          </motion.p>

          <motion.div
            className="hero__cta-row"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.28}
          >
            <a href="#projects" className="btn btn--primary">
              <span>View My Projects</span>
              <ArrowRight size={17} />
            </a>

            {isResumeAvailable ? (
              <a
                href={portfolioData.resume.path}
                download={portfolioData.resume.fileName}
                className="btn btn--secondary"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={onResumeMissingClick}
                aria-disabled="true"
                title="Resume PDF not added yet — click for details"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </button>
            )}
          </motion.div>

          <motion.div
            className="hero__meta"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.34}
          >
            <div className="hero__socials">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="Visit Harshavardhan Patil on GitHub"
              >
                <GitHubIcon size={19} />
              </a>

              {hasLinkedIn ? (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                  aria-label="Visit Harshavardhan Patil on LinkedIn"
                >
                  <LinkedInIcon size={19} />
                </a>
              ) : (
                <a
                  href="#contact"
                  className="icon-btn icon-btn--muted"
                  aria-label="LinkedIn URL configurable in portfolio data"
                  title="LinkedIn profile URL can be added in src/data/portfolioData.js"
                >
                  <LinkedInIcon size={19} />
                </a>
              )}

              {hasEmail && (
                <a
                  href={`mailto:${profile.email.trim()}`}
                  className="icon-btn"
                  aria-label="Send an email to Harshavardhan Patil"
                >
                  <Mail size={19} />
                </a>
              )}
            </div>

            <span className="hero__divider" aria-hidden="true" />

            <p className="hero__location">
              <MapPin size={15} aria-hidden="true" />
              <span>{profile.location}</span>
            </p>
          </motion.div>
        </div>

        {/* Right: Professional rounded portrait card with initials fallback */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="identity-stage">
            <div className="identity-stage__glow" aria-hidden="true" />
            <div className="identity-stage__ring identity-stage__ring--outer" aria-hidden="true" />
            <div className="identity-stage__ring identity-stage__ring--inner" aria-hidden="true" />

            <div className="identity-card">
              <div className="identity-card__top">
                <span className="identity-card__badge">KITCOEK</span>
                <span className="identity-card__year">2024–2028 · CGPA 8.70</span>
              </div>

              {showPhoto ? (
                <div className="identity-portrait">
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt || profile.shortName}
                    className="identity-portrait__img"
                    width="2217"
                    height="2956"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    onError={() => setPhotoError(true)}
                  />
                </div>
              ) : (
                <div className="identity-avatar" aria-hidden="true">
                  <span className="identity-avatar__ring" />
                  <span className="identity-avatar__initials">{profile.initials}</span>
                </div>
              )}

              <div className="identity-card__info">
                <p className="identity-card__name">{profile.shortName}</p>
                <p className="identity-card__role">AI &amp; ML Student · Full Stack Developer</p>
              </div>

              <div className="identity-card__tags">
                {profile.roleTags.map((tag) => (
                  <span key={tag} className="identity-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
