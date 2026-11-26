import React, { useMemo, useState } from 'react';
import '../css/Project.css';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projectsData';
import ProjectFilters from './ProjectFilters';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const Project = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { all: PROJECTS.length };
    PROJECTS.forEach((project) => {
      counts[project.category] = (counts[project.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="projects-container">
        <header className="projects-header">
          <h1 id="projects-heading" className="sec3-h1 projects-title">
            My <span>Projects</span>
          </h1>
          <p className="projects-subtitle">
            Live web products, full-stack engineering applications, and client
            websites built with a focus on clean frontend architecture and
            practical user experience.
          </p>
        </header>

        <ProjectFilters
          categories={PROJECT_CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          counts={categoryCounts}
        />

        <div
          id="projects-grid-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="projects-grid"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Project;
