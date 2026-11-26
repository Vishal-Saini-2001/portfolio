import React, { useState } from 'react';

const ProjectCard = ({ project, onOpenDetails }) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const visibleTech = project.techStack.slice(0, 4);
  const remainingTechCount = project.techStack.length - visibleTech.length;
  const displayTags =
    visibleTech.length > 0 ? visibleTech : project.focusTags || [];

  return (
    <article className="project-card">
      <div
        className={`project-thumb-wrap ${!imgLoaded && !imgError ? 'is-loading' : ''}`}
      >
        {!imgError ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className={`project-thumb ${imgLoaded ? 'is-loaded' : ''}`}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="project-thumb-fallback" aria-label={project.title}>
            <span className="fallback-monogram">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
            <span className="fallback-caption">{project.title}</span>
          </div>
        )}
        <span className={`project-category-pill category-${project.category}`}>
          {project.categoryLabel}
        </span>
      </div>

      <div className="project-card-body">
        <div className="project-meta-row">
          <span className="project-role-badge">{project.badge}</span>
        </div>

        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.shortDescription}</p>

        {displayTags.length > 0 && (
          <ul
            className="project-tags"
            aria-label={
              visibleTech.length > 0 ? 'Technologies used' : 'Project highlights'
            }
          >
            {displayTags.map((tag) => (
              <li
                key={tag}
                className={`project-tag ${visibleTech.length > 0 ? 'is-tech' : ''}`}
              >
                {tag}
              </li>
            ))}
            {remainingTechCount > 0 && (
              <li className="project-tag is-more">+{remainingTechCount} more</li>
            )}
          </ul>
        )}

        <div className="project-card-actions">
          <button
            type="button"
            className="project-btn project-btn-secondary"
            onClick={() => onOpenDetails(project)}
          >
            <span>View Details</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </button>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn project-btn-primary"
            aria-label={`Visit live website for ${project.title} (opens in a new tab)`}
          >
            <span>Live Site</span>
            <svg
              width="14"
              height="14"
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
              className="project-btn project-btn-icon"
              aria-label={`View GitHub repository for ${project.title} (opens in a new tab)`}
              title="GitHub Repository"
            >
              <i className="fa-brands fa-github" aria-hidden="true"></i>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
