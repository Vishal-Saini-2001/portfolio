import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import FeatureList from '../components/FeatureList';
import { CheckIcon } from '../components/Icons';
import ProjectDetailHeader from '../components/ProjectDetailHeader';
import ProjectImageGallery from '../components/ProjectImageGallery';
import ProjectNavigation from '../components/ProjectNavigation';
import TechStack from '../components/TechStack';
import { getProjectBySlug, PROJECTS } from '../data/projectsData';
import { updatePageMetadata } from '../utils/seo';

const ProjectDetailPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();

  const orderedProjects = useMemo(
    () => [...PROJECTS].sort((a, b) => a.displayOrder - b.displayOrder),
    []
  );

  const project = useMemo(() => getProjectBySlug(slug), [slug]);

  useEffect(() => {
    if (project) {
      updatePageMetadata(project.seo.title, project.seo.description);
    } else {
      updatePageMetadata(
        'Project Not Found | Vishal Saini',
        'The requested project could not be found in Vishal Saini’s portfolio.'
      );
    }
  }, [project]);

  if (!project) {
    return (
      <div className="container">
        <div className="not-found-box">
          <h1>Project not found</h1>
          <p>
            The project route you requested does not match an active showcase
            entry.
          </p>
          <Link to="/" className="btn btn-primary">
            Back to All Projects
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = orderedProjects.findIndex(
    (item) => item.slug === project.slug
  );
  const previousProject =
    orderedProjects[
      (currentIndex - 1 + orderedProjects.length) % orderedProjects.length
    ];
  const nextProject =
    orderedProjects[(currentIndex + 1) % orderedProjects.length];

  return (
    <article className="detail-page">
      <div className="container">
        <ProjectDetailHeader project={project} />

        <ProjectImageGallery
          title={project.title}
          liveUrl={project.liveUrl}
          screenshots={project.screenshots}
        />

        <div className="detail-sections">
          <section aria-labelledby="project-overview-heading">
            <h2 id="project-overview-heading" className="detail-section-title">
              Project Overview
            </h2>
            <div className="overview-grid">
              <div className="surface-card">
                <span className="surface-card-label">What It Is</span>
                <p>{project.overview.what}</p>
              </div>
              <div className="surface-card">
                <span className="surface-card-label">Problem Solved</span>
                <p>{project.overview.problem}</p>
              </div>
              <div className="surface-card">
                <span className="surface-card-label">Intended For</span>
                <p>{project.overview.audience}</p>
              </div>
              <div className="surface-card">
                <span className="surface-card-label">My Contribution</span>
                <p>{project.overview.contribution}</p>
              </div>
            </div>
          </section>

          <FeatureList features={project.features} />

          <TechStack technologies={project.technologies} />

          <section aria-labelledby="technical-impl-heading">
            <h2 id="technical-impl-heading" className="detail-section-title">
              Technical Implementation
            </h2>
            <div className="surface-card">
              <p className="impl-summary">{project.technicalDetails.summary}</p>
              <ul className="impl-list">
                {project.technicalDetails.highlights.map((highlight) => (
                  <li key={highlight}>
                    <CheckIcon size={15} />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {project.challenges && project.challenges.length > 0 && (
            <section aria-labelledby="challenges-heading">
              <h2 id="challenges-heading" className="detail-section-title">
                Challenges &amp; Solutions
              </h2>
              <div className="challenges-grid">
                {project.challenges.map((item) => (
                  <div key={item.challenge} className="challenge-card">
                    <div className="challenge-col">
                      <h3>Engineering Challenge</h3>
                      <p>{item.challenge}</p>
                    </div>
                    <div className="challenge-col is-solution">
                      <h3>Solution Implemented</h3>
                      <p>{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <ProjectNavigation
          previousProject={previousProject}
          nextProject={nextProject}
        />
      </div>
    </article>
  );
};

export default ProjectDetailPage;
