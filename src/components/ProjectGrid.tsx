import React from 'react';
import { Project, ProjectFilterId } from '../types/project';
import FeaturedProjectCard from './FeaturedProjectCard';
import ProjectCard from './ProjectCard';

interface ProjectGridProps {
  projects: Project[];
  activeFilter: ProjectFilterId;
  onResetFilters: () => void;
}

const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  activeFilter,
  onResetFilters,
}) => {
  if (projects.length === 0) {
    return (
      <div
        id="project-gallery-grid"
        role="tabpanel"
        aria-labelledby={`filter-tab-${activeFilter}`}
        className="projects-bento-grid"
      >
        <div className="empty-search-state">
          <h2>No matching projects found</h2>
          <p>
            Try adjusting your search query or switching back to all project
            categories.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onResetFilters}
          >
            Reset Filters
          </button>
        </div>
      </div>
    );
  }

  const useLeadFeaturedCard = projects.length % 2 === 1;

  return (
    <div
      id="project-gallery-grid"
      role="tabpanel"
      aria-labelledby={`filter-tab-${activeFilter}`}
      className="projects-bento-grid"
    >
      {projects.map((project, index) => {
        if (useLeadFeaturedCard && index === 0) {
          return <FeaturedProjectCard key={project.slug} project={project} />;
        }
        return <ProjectCard key={project.slug} project={project} />;
      })}
    </div>
  );
};

export default ProjectGrid;
