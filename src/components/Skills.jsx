import { motion } from 'framer-motion';
import {
  Code2,
  Sparkles,
  MonitorSmartphone,
  Server,
  Database,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Code2,
  Sparkles,
  MonitorSmartphone,
  Server,
  Database,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">Toolkit</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I work with across AI, Computer Vision, Java backends, and
            full stack web applications.
          </p>
        </motion.div>

        <div className="skills-grid">
          {portfolioData.skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                className="skill-card glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="skill-card__head">
                  <div className="skill-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <p className="skill-card__desc">{category.description}</p>
                  </div>
                </div>

                <ul className="skill-list" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
