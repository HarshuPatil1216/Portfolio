import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Lightbulb,
  Layers,
  ScanEye,
  GraduationCap,
  MapPin,
  Compass,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  BrainCircuit,
  ScanEye,
  Layers,
  Lightbulb,
};

export default function About() {
  const { about, profile } = portfolioData;
  const [photoError, setPhotoError] = useState(false);
  const showPhoto = Boolean(profile.photo) && !photoError;

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">Profile</span>
          <h2 className="section-title">{about.heading}</h2>
          <p className="section-subtitle">{profile.intro}</p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-narrative glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-profile">
              <div className="about-portrait">
                {showPhoto ? (
                  <img
                    src={profile.photo}
                    alt={profile.photoAlt || profile.shortName}
                    className="about-portrait__img"
                    width="2217"
                    height="2956"
                    loading="lazy"
                    decoding="async"
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  <span className="about-portrait__fallback" aria-hidden="true">
                    {profile.initials}
                  </span>
                )}
              </div>
              <div className="about-profile__info">
                <p className="about-profile__name">{profile.shortName}</p>
                <p className="about-profile__role">B.Tech CSE – AI &amp; ML · 2024–2028 · CGPA 8.70</p>
              </div>
            </div>

            <div className="about-narrative__body">
              {about.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="about-facts">
              <div className="about-fact">
                <GraduationCap size={17} className="about-fact__icon" aria-hidden="true" />
                <div>
                  <span className="about-fact__label">Institution</span>
                  <span className="about-fact__value">{profile.college}</span>
                </div>
              </div>
              <div className="about-fact">
                <Compass size={17} className="about-fact__icon" aria-hidden="true" />
                <div>
                  <span className="about-fact__label">Specialization</span>
                  <span className="about-fact__value">AI &amp; Machine Learning</span>
                </div>
              </div>
              <div className="about-fact">
                <MapPin size={17} className="about-fact__icon" aria-hidden="true" />
                <div>
                  <span className="about-fact__label">Location</span>
                  <span className="about-fact__value">{profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="about-cards">
            {about.focusAreas.map((item, idx) => {
              const Icon = iconMap[item.icon] || BrainCircuit;
              return (
                <motion.article
                  key={item.id}
                  className="focus-card glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="focus-card__icon" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <h3 className="focus-card__title">{item.title}</h3>
                  <p className="focus-card__desc">{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
