import React, { useEffect, useState } from 'react';

const ProjectModal = ({ project, onClose }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!project) return undefined;

    setImgLoaded(false);
    setImgError(false);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          type="button"
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close project details"
          autoFocus
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="project-modal-scroll">
          <div
            className={`project-modal-hero ${!imgLoaded && !imgError ? 'is-loading' : ''}`}
          >
            {!imgError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                className={`project-modal-img ${imgLoaded ? 'is-loaded' : ''}`}
                onLoad={() => setImgLoaded(true)}
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="project-thumb-fallback">
                <span className="fallback-monogram">
                  {project.title.slice(0, 2).toUpperCase()}
                </span>
                <span className="fallback-caption">{project.title}</span>
              </div>
            )}
          </div>

          <div className="project-modal-content">
            <div className="project-modal-header">
              <div>
                <div className="project-modal-badges">
                  <span
                    className={`project-category-pill is-inline category-${project.category}`}
                  >
                    {project.categoryLabel}
                  </span>
                  <span className="project-role-badge">{project.badge}</span>
                </div>
                <h2 id="project-modal-title" className="project-modal-title">
                  {project.title}
                </h2>
                <p className="project-modal-subtitle">{project.subtitle}</p>
              </div>

              <div className="project-modal-links">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn project-btn-primary"
                >
                  <span>Visit Live Project</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-secondary"
                  >
                    <i className="fa-brands fa-github" aria-hidden="true"></i>
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </div>

            <div className="project-modal-grid">
              <div className="project-detail-block">
                <h3>Overview</h3>
                <p>{project.overview}</p>
              </div>

              <div className="project-detail-block">
                <h3>Problem &amp; Purpose</h3>
                <p>{project.purpose}</p>
              </div>
            </div>

            <div className="project-detail-block">
              <h3>My Contribution</h3>
              <p>{project.contribution}</p>
            </div>

            <div className="project-detail-block">
              <h3>Key Features</h3>
              <ul className="project-feature-list">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <span className="feature-check" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.techStack.length > 0 && (
              <div className="project-detail-block">
                <h3>Technology Stack</h3>
                <ul className="project-tags is-modal">
                  {project.techStack.map((tech) => (
                    <li key={tech} className="project-tag is-tech">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
