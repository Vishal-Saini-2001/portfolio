import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types/project';
import { ArrowLeftIcon, ExternalLinkIcon, GitHubIcon } from './Icons';

interface ProjectDetailHeaderProps {
  project: Project;
}

const ProjectDetailHeader: React.FC<ProjectDetailHeaderProps> = ({
  project,
}) => {
  const allTechBadges = [
    ...(project.technologies.frontend ?? []),
    ...(project.technologies.backend ?? []),
    ...(project.technologies.database ?? []),
    ...(project.technologies.authSecurity ?? []),
    ...(project.technologies.testing ?? []),
    ...(project.technologies.toolsLibraries ?? []),
  ];

  const badgeItems =
    allTechBadges.length > 0 ? allTechBadges.slice(0, 8) : project.cardTags;

  return (
    <>
      <nav className="breadcrumb-nav" aria-label="Breadcrumb">
        <Link to="/" className="breadcrumb-link">
          <ArrowLeftIcon size={14} />
          <span>All Projects</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.title}</span>
      </nav>

      <header className="detail-header">
        <div className="detail-header-main">
          <div className="detail-header-badges">
            <span className="category-badge">{project.category}</span>
            {project.featured && (
              <span className="featured-badge">Featured Project</span>
            )}
          </div>

          <h1 className="detail-title">{project.title}</h1>
          <p className="detail-subtitle">{project.subtitle}</p>
          <p className="detail-short-desc">{project.shortDescription}</p>

          <ul className="tech-pill-row" aria-label="Project technologies">
            {badgeItems.map((tech) => (
              <li key={tech} className="tech-pill">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="detail-header-actions">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>Live Demo</span>
            <ExternalLinkIcon size={15} />
          </a>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-subtle"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </header>
    </>
  );
};

export default ProjectDetailHeader;
