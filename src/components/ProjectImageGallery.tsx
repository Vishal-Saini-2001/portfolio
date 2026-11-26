import React, { useEffect, useState } from 'react';
import { ProjectScreenshot } from '../types/project';

interface ProjectImageGalleryProps {
  title: string;
  liveUrl: string;
  screenshots: ProjectScreenshot[];
}

const getHostname = (url: string): string => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

const ProjectImageGallery: React.FC<ProjectImageGalleryProps> = ({
  title,
  liveUrl,
  screenshots,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setImageError(false);
  }, [title, screenshots]);

  const current = screenshots[activeIndex] ?? screenshots[0];

  if (!current) {
    return null;
  }

  return (
    <section className="gallery-section" aria-label="Project preview">
      <div className="browser-frame">
        <div className="browser-frame-bar">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="browser-url-pill">{getHostname(liveUrl)}</span>
        </div>

        {!imageError ? (
          <img
            src={current.src}
            alt={current.alt}
            className="gallery-main-img"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="card-media-fallback" style={{ minHeight: 320 }}>
            <strong>{title.slice(0, 2).toUpperCase()}</strong>
            <span>Preview unavailable</span>
          </div>
        )}
      </div>

      {current.caption && (
        <p className="gallery-caption">{current.caption}</p>
      )}

      {screenshots.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label="Additional screenshots">
          {screenshots.map((shot, idx) => (
            <button
              key={shot.alt}
              type="button"
              className={`gallery-thumb-btn ${idx === activeIndex ? 'is-active' : ''}`}
              aria-label={`View screenshot ${idx + 1}`}
              aria-pressed={idx === activeIndex}
              onClick={() => {
                setActiveIndex(idx);
                setImageError(false);
              }}
            >
              <img src={shot.src} alt={shot.alt} loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProjectImageGallery;
