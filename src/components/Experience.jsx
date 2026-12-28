import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Hash,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const items = portfolioData.experience;
  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, items.length]);

  const showPrev = () => {
    setSelectedIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">Experience &amp; Credentials</span>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Verified internship experience and structured technical training programs, paired with
            original certificates below.
          </p>
        </motion.div>

        {/* Experience Cards: clearly distinguishes Internship vs Training */}
        <div className="experience-grid">
          {items.map((entry, idx) => {
            const isInternship = entry.type === 'internship';
            const TypeIcon = isInternship ? Briefcase : BookOpen;

            return (
              <motion.article
                key={entry.id}
                className="experience-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="experience-card__head">
                  <div className={`experience-type-icon experience-type-icon--${entry.type}`}>
                    <TypeIcon size={20} aria-hidden="true" />
                  </div>

                  <div className="experience-card__badges">
                    <span className={`exp-badge exp-badge--${entry.type}`}>
                      {entry.typeLabel}
                    </span>
                    <span className="experience-card__duration-note">{entry.durationNote}</span>
                  </div>
                </div>

                <div className="experience-card__main">
                  <h3 className="experience-card__title">{entry.programTitle}</h3>
                  <p className="experience-card__org">{entry.organization}</p>
                  <p className="experience-card__summary">{entry.summary}</p>
                </div>

                <dl className="experience-meta">
                  <div className="experience-meta__row">
                    <dt>
                      <Calendar size={14} aria-hidden="true" />
                      <span>Duration</span>
                    </dt>
                    <dd>{entry.duration}</dd>
                  </div>
                  <div className="experience-meta__row">
                    <dt>
                      <ShieldCheck size={14} aria-hidden="true" />
                      <span>Issued</span>
                    </dt>
                    <dd>{entry.issuedOn}</dd>
                  </div>
                  <div className="experience-meta__row">
                    <dt>
                      <Hash size={14} aria-hidden="true" />
                      <span>{entry.credentialLabel}</span>
                    </dt>
                    <dd className="experience-meta__id">{entry.credentialId}</dd>
                  </div>
                </dl>

                <div className="experience-card__actions">
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => setSelectedIndex(idx)}
                  >
                    <Maximize2 size={15} />
                    <span>View Certificate</span>
                  </button>

                  <a
                    href={entry.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost btn--sm"
                  >
                    <span>{entry.websiteLabel}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Certificate Gallery */}
        <div className="cert-gallery">
          <motion.div
            className="cert-gallery__header"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="cert-gallery__title">Certificate Gallery</h3>
            <p className="cert-gallery__subtitle">
              Original certificates preserved without modification. Select any certificate to
              enlarge and inspect full details.
            </p>
          </motion.div>

          <div className="cert-grid">
            {items.map((entry, idx) => (
              <motion.article
                key={`${entry.id}-cert`}
                className="cert-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="cert-card__top">
                  <span className={`exp-badge exp-badge--${entry.type}`}>{entry.typeLabel}</span>
                  <span className="cert-card__issued">Issued {entry.issuedOn}</span>
                </div>

                <button
                  type="button"
                  className="cert-preview"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Enlarge ${entry.organization} ${entry.programTitle} certificate`}
                >
                  <img
                    src={entry.certificateImage}
                    alt={entry.certificateAlt}
                    className="cert-preview__img"
                    width={entry.imageWidth}
                    height={entry.imageHeight}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="cert-preview__hint" aria-hidden="true">
                    <Maximize2 size={15} />
                    <span>Enlarge</span>
                  </span>
                </button>

                <div className="cert-card__body">
                  <h4 className="cert-card__title">{entry.programTitle}</h4>
                  <p className="cert-card__org">
                    {entry.organization} · {entry.certificateHeading}
                  </p>
                  <div className="cert-card__meta">
                    <span>{entry.duration}</span>
                    <span className="cert-card__id">
                      {entry.credentialLabel}: {entry.credentialId}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Click-to-Enlarge Certificate Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-backdrop lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-lightbox-title"
          >
            <motion.div
              className="modal-card lightbox-card"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-header">
                <div className="lightbox-header__info">
                  <span className={`exp-badge exp-badge--${selected.type}`}>
                    {selected.typeLabel}
                  </span>
                  <h3 id="certificate-lightbox-title" className="lightbox-title">
                    {selected.programTitle}
                  </h3>
                  <p className="lightbox-org">{selected.organization}</p>
                </div>

                <button
                  type="button"
                  className="modal-close lightbox-close"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="lightbox-stage">
                {items.length > 1 && (
                  <button
                    type="button"
                    className="lightbox-nav lightbox-nav--prev"
                    onClick={showPrev}
                    aria-label="View previous certificate"
                  >
                    <ChevronLeft size={20} />
                  </button>
                )}

                <img
                  src={selected.certificateImage}
                  alt={selected.certificateAlt}
                  className="lightbox-img"
                  width={selected.imageWidth}
                  height={selected.imageHeight}
                />

                {items.length > 1 && (
                  <button
                    type="button"
                    className="lightbox-nav lightbox-nav--next"
                    onClick={showNext}
                    aria-label="View next certificate"
                  >
                    <ChevronRight size={20} />
                  </button>
                )}
              </div>

              <div className="lightbox-footer">
                <div className="lightbox-details">
                  <span>
                    <strong>Duration:</strong> {selected.duration}
                  </span>
                  <span>
                    <strong>Issued:</strong> {selected.issuedOn}
                  </span>
                  <span>
                    <strong>{selected.credentialLabel}:</strong> {selected.credentialId}
                  </span>
                </div>

                <a
                  href={selected.certificateImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <ExternalLink size={14} />
                  <span>Open Original</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
