import React from 'react';
import { DEVELOPER_PROFILE } from '../data/profileData';

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <span>
          {DEVELOPER_PROFILE.name} · {DEVELOPER_PROFILE.title} ·{' '}
          {DEVELOPER_PROFILE.availability}
        </span>

        <div className="footer-links">
          <a
            href={DEVELOPER_PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href={DEVELOPER_PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href={DEVELOPER_PROFILE.links.resume}
            download={DEVELOPER_PROFILE.links.resumeFileName}
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
