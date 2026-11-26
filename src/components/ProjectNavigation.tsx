import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types/project';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

interface ProjectNavigationProps {
  previousProject: Project;
  nextProject: Project;
}

const ProjectNavigation: React.FC<ProjectNavigationProps> = ({
  previousProject,
  nextProject,
}) => {
  return (
    <nav className="project-bottom-nav" aria-label="Project navigation">
      <Link
        to={`/projects/${previousProject.slug}`}
        className="nav-pager-card"
      >
        <span className="nav-pager-kicker">
          <ArrowLeftIcon size={13} />
          <span>Previous Project</span>
        </span>
        <span className="nav-pager-title">{previousProject.title}</span>
      </Link>

      <Link to="/" className="btn btn-subtle">
        Back to All Projects
      </Link>

      <Link
        to={`/projects/${nextProject.slug}`}
        className="nav-pager-card is-next"
      >
        <span className="nav-pager-kicker">
          <span>Next Project</span>
          <ArrowRightIcon size={13} />
        </span>
        <span className="nav-pager-title">{nextProject.title}</span>
      </Link>
    </nav>
  );
};

export default ProjectNavigation;
