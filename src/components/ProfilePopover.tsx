import React, { useEffect, useRef } from 'react';
import { DEVELOPER_PROFILE } from '../data/profileData';
import {
  BriefcaseIcon,
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  GraduationCapIcon,
  LinkedInIcon,
} from './Icons';

interface ProfilePopoverProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const ProfilePopover: React.FC<ProfilePopoverProps> = ({
  isOpen,
  onClose,
  triggerRef,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        triggerRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={panelRef}
      id="developer-profile-popover"
      role="dialog"
      aria-label="Developer profile overview"
      className="profile-popover"
    >
      <div className="popover-head">
        <div>
          <h2 className="popover-name">{DEVELOPER_PROFILE.name}</h2>
          <p className="popover-role">{DEVELOPER_PROFILE.title}</p>
        </div>
        <button
          type="button"
          className="popover-close"
          onClick={onClose}
          aria-label="Close profile overview"
        >
          <CloseIcon size={14} />
        </button>
      </div>

      <div className="popover-meta-list">
        <div className="popover-meta-row">
          <span className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            {DEVELOPER_PROFILE.availability}
          </span>
        </div>
        <div className="popover-meta-row">
          <BriefcaseIcon size={15} />
          <span>
            <strong>{DEVELOPER_PROFILE.experienceDetail}</strong> Industry Experience
          </span>
        </div>
        <div className="popover-meta-row">
          <GraduationCapIcon size={15} />
          <span>{DEVELOPER_PROFILE.education}</span>
        </div>
      </div>

      <div className="popover-section">
        <span className="popover-label">Core Technologies</span>
        <div className="mini-pill-list">
          {DEVELOPER_PROFILE.coreTechnologies.map((tech) => (
            <span key={tech} className="mini-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="popover-section">
        <span className="popover-label">Additional Exposure</span>
        <div className="mini-pill-list">
          {DEVELOPER_PROFILE.additionalTechnologies.map((tech) => (
            <span key={tech} className="mini-pill">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="popover-links">
        <a
          href={DEVELOPER_PROFILE.links.resume}
          download={DEVELOPER_PROFILE.links.resumeFileName}
          className="btn btn-primary"
        >
          <DownloadIcon size={14} />
          <span>Resume</span>
        </a>
        <a
          href={DEVELOPER_PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-subtle"
        >
          <GitHubIcon size={14} />
          <span>GitHub</span>
        </a>
        <a
          href={DEVELOPER_PROFILE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-subtle"
        >
          <LinkedInIcon size={14} />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
};

export default ProfilePopover;
