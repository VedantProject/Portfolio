import { useState } from 'react';
import { Link } from 'react-router-dom';

function ProjectCard({ id, title, description, details, tags, github, live, image, imageAlt }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="project-card">
      <div className="project-image-placeholder">
        <img src={image} alt={imageAlt} />
      </div>

      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>

        {showDetails ? <p className="project-extra">{details}</p> : null}

        <div className="project-tags">
          {tags.map((tag) => (
            <span key={tag} className="project-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-buttons">
          <button type="button" className="project-link project-toggle" onClick={() => setShowDetails(!showDetails)}>
            {showDetails ? 'Hide Details' : 'View Details'}
          </button>
          <Link className="project-link" to={`/projects/${id}`}>
            Open Project
          </Link>
        </div>

        <div className="project-buttons project-links-bottom">
          <a className="project-link" href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {live ? (
            <a className="project-link project-link-live" href={live} target="_blank" rel="noreferrer">
              Live Demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
