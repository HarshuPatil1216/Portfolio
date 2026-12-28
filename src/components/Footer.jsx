import { ChevronUp, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Footer() {
  const { profile, navLinks } = portfolioData;
  const year = new Date().getFullYear();
  const hasLinkedIn = Boolean(profile.links.linkedin && profile.links.linkedin.trim());
  const hasEmail = Boolean(profile.email && profile.email.trim());

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="brand">
              <span className="brand__monogram" aria-hidden="true">
                {profile.initials}
              </span>
              <span className="brand__name">{profile.shortName}</span>
            </a>
            <p className="footer__tagline">
              AI &amp; ML Engineering Student at KITCOEK building practical solutions with AI,
              Computer Vision, Java, and Full Stack technologies.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer__socials">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={18} />
            </a>
            {hasLinkedIn && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={18} />
              </a>
            )}
            {hasEmail && (
              <a
                href={`mailto:${profile.email.trim()}`}
                className="icon-btn"
                aria-label="Send email"
              >
                <Mail size={18} />
              </a>
            )}
            <a href="#home" className="icon-btn" aria-label="Back to top">
              <ChevronUp size={18} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <p className="footer__built">Built with React, Vite &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
