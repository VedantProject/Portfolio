import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <main className="not-found">
        <div className="not-found-card">
          <h1>Project not found</h1>
          <Link to="/projects" className="btn btn-primary">
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="project-detail">
        <div className="container project-detail-grid">
          <div className="project-detail-image">
            <img src={project.image} alt={project.imageAlt} />
          </div>

          <div className="project-detail-content">
            <h1 className="section-title project-detail-title">{project.title}</h1>
            <p>{project.description}</p>
            <p>{project.details}</p>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-buttons">
              <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {project.live ? (
                <a className="project-link project-link-live" href={project.live} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProjectDetail;
