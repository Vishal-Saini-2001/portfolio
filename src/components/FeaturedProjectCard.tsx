import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types/project';
import { ArrowRightIcon, CheckIcon, ExternalLinkIcon } from './Icons';

interface FeaturedProjectCardProps {
  project: Project;
}

const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({
  project,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="featured-split-card grid-span-12">
      <Link
        to={`/projects/${project.slug}`}
        className="featured-split-media"
        aria-label={`Inspect ${project.title}`}
      >
        {!imageError ? (
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            className="card-media-img"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="card-media-fallback" aria-label={project.title}>
            <strong>{project.title.slice(0, 2).toUpperCase()}</strong>
            <span>{project.category}</span>
          </div>
        )}
      </Link>

      <div className="featured-split-body">
        <div className="card-meta-top">
          <span className="category-badge">{project.category}</span>
          {project.featured && (
            <span className="featured-badge">Featured Project</span>
          )}
        </div>

        <h2 className="card-title">
          <Link to={`/projects/${project.slug}`} className="card-title-link">
            {project.title}
          </Link>
        </h2>

        <p className="card-desc">{project.shortDescription}</p>

        <ul className="featured-highlights">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature.title}>
              <CheckIcon size={14} />
              <span>{feature.title}</span>
            </li>
          ))}
        </ul>

        <ul className="tech-pill-row" aria-label="Primary technologies">
          {project.cardTags.map((tag) => (
            <li key={tag} className="tech-pill">
              {tag}
            </li>
          ))}
        </ul>

        <div className="card-actions">
          <Link
            to={`/projects/${project.slug}`}
            className="card-action-details"
          >
            <span>View Project Details</span>
            <ArrowRightIcon size={15} />
          </Link>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-subtle"
            aria-label={`Live Demo for ${project.title}`}
          >
            <span>Live Demo</span>
            <ExternalLinkIcon size={14} />
          </a>
        </div>
      </div>
    </article>
  );
};

export default FeaturedProjectCard;
