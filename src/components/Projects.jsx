import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectArtwork from './ProjectArtwork';
import { GitHubIcon } from './SocialIcons';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'all'
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === activeCategory);

  const featuredProject =
    activeCategory === 'all' ? filteredProjects.find((p) => p.featured) : null;
  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <div className="projects-top">
          <motion.div
            className="section-header projects-top__header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-kicker">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              A mix of open-source software, hackathon builds, academic applications, and AI
              concepts. Each project reflects its honest development stage.
            </p>
          </motion.div>

          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {portfolioData.projectCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="filter-tab__pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="filter-tab__label">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {featuredProject && (
              <article className="project-featured glass-card">
                <div
                  className="project-featured__media"
                  onClick={() => setSelectedProject(featuredProject)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(featuredProject);
                    }
                  }}
                  aria-label={`View details for ${featuredProject.name}`}
                >
                  <ProjectArtwork variant={featuredProject.artwork} className="project-artwork" />
                  <span className="project-status-badge">{featuredProject.status}</span>
                </div>

                <div className="project-featured__body">
                  <div className="project-meta-row">
                    <span className="chip chip--accent">{featuredProject.categoryLabel}</span>
                    <span className="project-meta-featured">Featured Build</span>
                  </div>

                  <h3 className="project-featured__title">{featuredProject.name}</h3>
                  <p className="project-featured__subtitle">{featuredProject.fullTitle}</p>
                  <p className="project-featured__desc">{featuredProject.shortDescription}</p>

                  <ul className="project-features">
                    {featuredProject.features.map((feat) => (
                      <li key={feat}>
                        <Check size={15} className="project-features__icon" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-tech-row">
                    {featuredProject.technologies.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {featuredProject.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        <GitHubIcon size={16} />
                        <span>View on GitHub</span>
                      </a>
                    )}
                    {featuredProject.demoUrl && (
                      <a
                        href={featuredProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary btn--sm"
                      >
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => setSelectedProject(featuredProject)}
                    >
                      <span>Project Details</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            )}

            <div className="projects-grid">
              {gridProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  className="project-card glass-card"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div
                    className="project-card__media"
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    aria-label={`Inspect ${project.name} details`}
                  >
                    <ProjectArtwork variant={project.artwork} className="project-artwork" />
                    <span className="project-status-badge">{project.status}</span>
                  </div>

                  <div className="project-card__body">
                    <span className="project-card__category">{project.categoryLabel}</span>
                    <h3 className="project-card__title">{project.name}</h3>
                    <p className="project-card__desc">{project.shortDescription}</p>
                    <p className="project-card__highlight">
                      <strong>Focus:</strong> {project.highlight}
                    </p>

                    <div className="project-tech-row">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions project-actions--card">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--secondary btn--sm"
                        >
                          <GitHubIcon size={15} />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <span className="repo-pending" title="Repository link not published yet">
                          <GitHubIcon size={14} />
                          <span>Repo Configurable</span>
                        </span>
                      )}

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--secondary btn--sm"
                        >
                          <ExternalLink size={14} />
                          <span>Live Demo</span>
                        </a>
                      )}

                      <button
                        type="button"
                        className="btn btn--ghost btn--sm project-actions__details"
                        onClick={() => setSelectedProject(project)}
                      >
                        <span>Details</span>
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>

              <div className="modal-media">
                <ProjectArtwork variant={selectedProject.artwork} className="project-artwork" />
                <span className="project-status-badge">{selectedProject.status}</span>
              </div>

              <div className="modal-body">
                <div className="project-meta-row">
                  <span className="chip chip--accent">{selectedProject.categoryLabel}</span>
                </div>
                <h3 id="project-modal-title" className="modal-title">
                  {selectedProject.fullTitle || selectedProject.name}
                </h3>
                <p className="modal-desc">{selectedProject.shortDescription}</p>

                <div className="modal-section">
                  <h4>Key Highlights &amp; Features</h4>
                  <ul className="project-features">
                    {selectedProject.features.map((feat) => (
                      <li key={feat}>
                        <Check size={15} className="project-features__icon" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section">
                  <h4>Technologies Used</h4>
                  <div className="project-tech-row">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-actions">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <GitHubIcon size={17} />
                      <span>View Source on GitHub</span>
                    </a>
                  ) : (
                    <p className="modal-config-note">
                      GitHub repository URL is configurable in{' '}
                      <code>src/data/portfolioData.js</code> once published.
                    </p>
                  )}

                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary"
                    >
                      <ExternalLink size={16} />
                      <span>Open Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
