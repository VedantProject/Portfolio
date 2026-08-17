import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

function Projects() {
  return (
    <main>
      <section className="projects">
        <div className="container">
          <h1 className="section-title">Selected Projects</h1>
          <p className="section-subtitle">Hands-on projects demonstrating full-stack skills</p>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>

          <div className="projects-note">
            <Link to="/contact" className="btn btn-secondary">
              Ask About a Project
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Projects;
