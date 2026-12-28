import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Calendar, Users, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const typeIcon = {
  Hackathon: Sparkles,
  Recognition: Award,
  'Leadership & Club': Users,
  'Event Management': Calendar,
};

export default function Achievements() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-kicker">Beyond Code</span>
          <h2 className="section-title">Achievements &amp; Activities</h2>
          <p className="section-subtitle">
            Hackathons, student communities, and event coordination experiences alongside my
            engineering coursework.
          </p>
        </motion.div>

        <div className="timeline" ref={timelineRef}>
          <div className="timeline__track" aria-hidden="true">
            <motion.div
              className="timeline__progress"
              style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
            />
          </div>

          <div className="timeline__items">
            {portfolioData.achievements.map((item, idx) => {
              const Icon = typeIcon[item.type] || Award;
              return (
                <motion.article
                  key={item.id}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="timeline-item__node" aria-hidden="true">
                    <Icon size={17} />
                  </div>

                  <div className="timeline-card glass-card">
                    <div className="timeline-card__head">
                      <span className="chip chip--accent">{item.role}</span>
                      <span className="timeline-card__period">{item.period}</span>
                    </div>
                    <h3 className="timeline-card__title">{item.title}</h3>
                    <p className="timeline-card__org">{item.organization}</p>
                    <p className="timeline-card__desc">{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
