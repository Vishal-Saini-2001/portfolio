import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DEVELOPER_PROFILE } from '../data/profileData';
import {
  ChevronDownIcon,
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MenuIcon,
  UserIcon,
} from './Icons';
import ProfilePopover from './ProfilePopover';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const profileBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const isProjectsActive =
    location.pathname === '/' || location.pathname.startsWith('/projects/');

  return (
    <header className="site-nav">
      <div className="container site-nav-inner">
        <Link to="/" className="brand-link" aria-label="Vishal Saini — Projects Home">
          <span className="brand-mark" aria-hidden="true">
            {DEVELOPER_PROFILE.initials}
          </span>
          <span>{DEVELOPER_PROFILE.name}</span>
        </Link>

        <nav className="nav-actions" aria-label="Primary navigation">
          <Link
            to="/"
            className={`nav-item ${isProjectsActive ? 'is-active' : ''}`}
          >
            Projects
          </Link>

          <div className="profile-popover-wrap">
            <button
              ref={profileBtnRef}
              type="button"
              className={`nav-item ${profileOpen ? 'is-active' : ''}`}
              aria-expanded={profileOpen}
              aria-controls="developer-profile-popover"
              onClick={() => setProfileOpen((prev) => !prev)}
            >
              <UserIcon size={14} />
              <span>Profile</span>
              <ChevronDownIcon size={13} />
            </button>

            <ProfilePopover
              isOpen={profileOpen}
              onClose={() => setProfileOpen(false)}
              triggerRef={profileBtnRef}
            />
          </div>

          <a
            href={DEVELOPER_PROFILE.links.resume}
            download={DEVELOPER_PROFILE.links.resumeFileName}
            className="nav-item"
          >
            <DownloadIcon size={14} />
            <span>Resume</span>
          </a>

          <a
            href={DEVELOPER_PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item"
          >
            <GitHubIcon size={15} />
            <span>GitHub</span>
          </a>

          <a
            href={DEVELOPER_PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item"
          >
            <LinkedInIcon size={15} />
            <span>LinkedIn</span>
          </a>
        </nav>

        <button
          type="button"
          className="nav-mobile-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <Link
            to="/"
            className={`nav-item ${isProjectsActive ? 'is-active' : ''}`}
          >
            Projects
          </Link>
          <a
            href={DEVELOPER_PROFILE.links.resume}
            download={DEVELOPER_PROFILE.links.resumeFileName}
            className="nav-item"
          >
            <DownloadIcon size={14} />
            <span>Download Resume</span>
          </a>
          <a
            href={DEVELOPER_PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item"
          >
            <GitHubIcon size={15} />
            <span>GitHub</span>
          </a>
          <a
            href={DEVELOPER_PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item"
          >
            <LinkedInIcon size={15} />
            <span>LinkedIn</span>
          </a>
          <div className="popover-section">
            <span className="popover-label">Developer Summary</span>
            <p className="popover-role">
              {DEVELOPER_PROFILE.title} · {DEVELOPER_PROFILE.experienceDetail} ·{' '}
              {DEVELOPER_PROFILE.availability}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
