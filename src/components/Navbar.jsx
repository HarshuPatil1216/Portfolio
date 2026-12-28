import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Mail, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Navbar({ activeSection, resumeStatus, onResumeMissingClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const { profile } = portfolioData;
  const isResumeAvailable = resumeStatus === 'available';

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="brand" aria-label="Harshavardhan Patil — Back to top">
          <span className="brand__monogram" aria-hidden="true">
            {portfolioData.profile.initials}
          </span>
          <span className="brand__name">Harshavardhan</span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {portfolioData.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-link__pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-link__label">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          {isResumeAvailable ? (
            <a
              href={portfolioData.resume.path}
              download={portfolioData.resume.fileName}
              className="btn btn--secondary btn--sm navbar__resume"
            >
              <Download size={15} />
              <span>Resume</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn--secondary btn--sm navbar__resume navbar__resume--pending"
              onClick={onResumeMissingClick}
              aria-disabled="true"
              title="Resume PDF not added yet — click for setup path"
            >
              <Download size={15} />
              <span>Resume</span>
            </button>
          )}

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              id="mobile-nav-drawer"
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-drawer__links">
                {portfolioData.navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={handleNavClick}
                      className={`mobile-link ${isActive ? 'mobile-link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>

              <div className="mobile-drawer__footer">
                {isResumeAvailable ? (
                  <a
                    href={portfolioData.resume.path}
                    download={portfolioData.resume.fileName}
                    onClick={handleNavClick}
                    className="btn btn--primary mobile-drawer__cta"
                  >
                    <Download size={16} />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn--secondary mobile-drawer__cta"
                    onClick={() => {
                      setMenuOpen(false);
                      onResumeMissingClick();
                    }}
                  >
                    <Download size={16} />
                    <span>Resume (Not Added Yet)</span>
                  </button>
                )}

                <div className="mobile-drawer__socials">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="Visit Harshavardhan Patil on GitHub"
                    onClick={handleNavClick}
                  >
                    <GitHubIcon size={18} />
                  </a>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="Visit Harshavardhan Patil on LinkedIn"
                    onClick={handleNavClick}
                  >
                    <LinkedInIcon size={18} />
                  </a>
                  <a
                    href={`mailto:${profile.email.trim()}`}
                    className="icon-btn"
                    aria-label="Send an email to Harshavardhan Patil"
                    onClick={handleNavClick}
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
