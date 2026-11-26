import React from 'react';
import { TechStackGroups } from '../types/project';

interface TechStackProps {
  technologies: TechStackGroups;
}

const TECH_GROUP_LABELS: Array<{
  key: keyof TechStackGroups;
  label: string;
}> = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'authSecurity', label: 'Authentication & Security' },
  { key: 'testing', label: 'Testing' },
  { key: 'toolsLibraries', label: 'Tools & Libraries' },
];

const TechStack: React.FC<TechStackProps> = ({ technologies }) => {
  const populatedGroups = TECH_GROUP_LABELS.filter(
    ({ key }) => (technologies[key]?.length ?? 0) > 0
  );

  if (populatedGroups.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="tech-stack-heading">
      <h2 id="tech-stack-heading" className="detail-section-title">
        Technology Stack
      </h2>
      <div className="tech-groups-grid">
        {populatedGroups.map(({ key, label }) => (
          <div key={key} className="tech-group-card">
            <h3 className="tech-group-title">{label}</h3>
            <div className="tech-group-items">
              {technologies[key]?.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
