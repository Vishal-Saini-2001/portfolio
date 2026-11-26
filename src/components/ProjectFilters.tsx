import React from 'react';
import { ProjectFilterId, ProjectFilterOption } from '../types/project';

interface ProjectFiltersProps {
  filters: ProjectFilterOption[];
  activeFilter: ProjectFilterId;
  counts: Record<ProjectFilterId, number>;
  onSelectFilter: (filterId: ProjectFilterId) => void;
}

const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  filters,
  activeFilter,
  counts,
  onSelectFilter,
}) => {
  return (
    <div
      className="filter-tablist"
      role="tablist"
      aria-label="Filter projects by category"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            id={`filter-tab-${filter.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls="project-gallery-grid"
            className={`filter-pill ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelectFilter(filter.id)}
          >
            <span>{filter.label}</span>
            <span className="filter-count">{counts[filter.id] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ProjectFilters;
