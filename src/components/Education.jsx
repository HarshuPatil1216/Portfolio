import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">Academic Background</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">
            Building a strong engineering foundation in Computer Science, Artificial Intelligence,
            and software development.
          </p>
        </motion.div>

        <motion.article
          className="education-card glass-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="education-card__left">
            <div className="education-emblem" aria-hidden="true">
              <GraduationCap size={34} />
            </div>
            <span className="education-status">{education.status}</span>
          </div>

          <div className="education-card__content">
            <div className="education-card__top-row">
              <p className="education-card__degree">{education.degree}</p>
              <div className="education-stats">
                <span className="education-stat">
                  <Calendar size={14} aria-hidden="true" />
                  <span>{education.period}</span>
                </span>
                <span className="education-stat education-stat--accent">
                  <Award size={14} aria-hidden="true" />
                  <span>CGPA: {education.cgpa}</span>
                </span>
              </div>
            </div>

            <h3 className="education-card__specialization">{education.specialization}</h3>

            <div className="education-meta">
              <span className="education-meta__item">
                <BookOpen size={16} aria-hidden="true" />
                <span>{education.institution}</span>
              </span>
              <span className="education-meta__item">
                <MapPin size={16} aria-hidden="true" />
                <span>{education.location}</span>
              </span>
            </div>

            <div className="education-topics">
              <span className="education-topics__label">Key Study &amp; Project Areas</span>
              <ul className="education-topics__list">
                {education.focusTopics.map((topic) => (
                  <li key={topic} className="tech-chip">
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
