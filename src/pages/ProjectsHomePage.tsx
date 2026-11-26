import React, { useEffect, useMemo, useState } from 'react';
import IdentityHeader from '../components/IdentityHeader';
import ProjectFilters from '../components/ProjectFilters';
import ProjectGrid from '../components/ProjectGrid';
import ProjectSearch from '../components/ProjectSearch';
import { PROJECT_FILTERS, PROJECTS } from '../data/projectsData';
import { ProjectFilterId } from '../types/project';
import { updatePageMetadata } from '../utils/seo';

const ProjectsHomePage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    updatePageMetadata(
      'Vishal Saini — Shipped Work | Frontend & Software Developer',
      'Project-focused portfolio of Vishal Saini featuring full-stack web applications, AI tools, utilities, and freelance client projects.'
    );
  }, []);

  const sortedProjects = useMemo(
    () => [...PROJECTS].sort((a, b) => a.displayOrder - b.displayOrder),
    []
  );

  const filterCounts = useMemo(() => {
    const counts: Record<ProjectFilterId, number> = {
      all: sortedProjects.length,
      'saas-products': 0,
      'ai-projects': 0,
      'client-projects': 0,
    };

    sortedProjects.forEach((project) => {
      counts[project.filterCategory] += 1;
    });

    return counts;
  }, [sortedProjects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return sortedProjects.filter((project) => {
      const matchesCategory =
        activeFilter === 'all' || project.filterCategory === activeFilter;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const techValues = Object.values(project.technologies).flat();
      const searchableText = [
        project.title,
        project.subtitle,
        project.category,
        project.shortDescription,
        ...project.cardTags,
        ...techValues,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [activeFilter, searchQuery, sortedProjects]);

  const handleResetFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <>
      <IdentityHeader />

      <section className="showcase-section" aria-labelledby="selected-projects-heading">
        <div className="container">
          <div className="showcase-heading-wrap">
            <h1 id="selected-projects-heading" className="showcase-title">
              Shipped Work
            </h1>
            <p className="showcase-subtitle">
              A collection of applications, products, and client projects I&apos;ve
              designed and developed.
            </p>
          </div>

          <div className="showcase-toolbar">
            <ProjectFilters
              filters={PROJECT_FILTERS}
              activeFilter={activeFilter}
              counts={filterCounts}
              onSelectFilter={setActiveFilter}
            />

            <ProjectSearch value={searchQuery} onChange={setSearchQuery} />
          </div>

          <ProjectGrid
            projects={filteredProjects}
            activeFilter={activeFilter}
            onResetFilters={handleResetFilters}
          />
        </div>
      </section>
    </>
  );
};

export default ProjectsHomePage;
