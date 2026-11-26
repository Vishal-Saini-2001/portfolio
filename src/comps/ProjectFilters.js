import React from 'react';

const ProjectFilters = ({ categories, activeCategory, onSelectCategory, counts }) => {
  return (
    <div
      className="project-filters"
      role="tablist"
      aria-label="Filter projects by category"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.id;
        const count = counts[category.id] ?? 0;

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            id={`tab-${category.id}`}
            aria-selected={isActive}
            aria-controls="projects-grid-panel"
            className={`filter-tab ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelectCategory(category.id)}
          >
            <span className="filter-tab-label">{category.label}</span>
            <span className="filter-tab-count" aria-label={`${count} projects`}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ProjectFilters;
