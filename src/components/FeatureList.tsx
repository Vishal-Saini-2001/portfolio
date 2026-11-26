import React from 'react';
import { ProjectFeature } from '../types/project';
import { CheckIcon } from './Icons';

interface FeatureListProps {
  features: ProjectFeature[];
}

const FeatureList: React.FC<FeatureListProps> = ({ features }) => {
  return (
    <section aria-labelledby="key-features-heading">
      <h2 id="key-features-heading" className="detail-section-title">
        Key Features
      </h2>
      <div className="features-grid">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <span className="feature-icon-box" aria-hidden="true">
              <CheckIcon size={15} />
            </span>
            <div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeatureList;
