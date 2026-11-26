import React from 'react';
import { DEVELOPER_PROFILE } from '../data/profileData';
import { GraduationCapIcon } from './Icons';

const FEATURED_STACK = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'TanStack Query',
  'Node.js',
  'FastAPI',
];

const IdentityHeader: React.FC = () => {
  return (
    <section className="identity-header" aria-label="Developer introduction">
      <div className="container identity-bar">
        <div className="identity-main">
          <div className="identity-title-row">
            <span className="identity-name">{DEVELOPER_PROFILE.name}</span>
            <span className="identity-divider" aria-hidden="true">
              /
            </span>
            <span className="identity-role">{DEVELOPER_PROFILE.title}</span>
          </div>

          <div className="identity-meta-row">
            <span>{DEVELOPER_PROFILE.experienceShort}</span>
            <span className="identity-divider" aria-hidden="true">
              ·
            </span>
            <span className="status-badge">
              <span className="status-dot" aria-hidden="true" />
              {DEVELOPER_PROFILE.availability}
            </span>
          </div>
        </div>

        <div className="identity-aside">
          <div className="identity-credentials">
            <span className="identity-credential">
              <GraduationCapIcon size={14} />
              <span>{DEVELOPER_PROFILE.education}</span>
            </span>
          </div>

          <ul className="identity-stack-row" aria-label="Core technologies">
            {FEATURED_STACK.map((tech) => (
              <li key={tech} className="identity-stack-pill">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default IdentityHeader;
