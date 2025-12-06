import type { Project } from '../types/portfolio'
import ProjectCarousel from './ProjectCarousel'

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="project-card">
      <header className="project-card-header">
        <div>
          <p className="project-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
        </div>
        <div className="project-badges">
          {project.badges.map((badge: string) => (
            <span key={badge} className="badge">
              {badge}
            </span>
          ))}
        </div>
      </header>

      <ProjectCarousel media={project.gallery} />

      <p className="project-description">{project.description}</p>

      <div className="project-meta">
        <div>
          <span>Año</span>
          <strong>{project.year}</strong>
        </div>
        <div>
          <span>Líneas de código</span>
          <strong>{project.linesOfCode.toLocaleString()}</strong>
        </div>
        <div>
          <span>Impacto</span>
          <strong>{project.impact}</strong>
        </div>
      </div>

      <div className="project-tech">
        {project.tech.map((tech: string) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="project-links">
        <a href={project.repoUrl} target="_blank" rel="noreferrer">
          Código fuente
        </a>
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="solid-btn">
          Ver demo
        </a>
      </div>
    </article>
  )
}

export default ProjectCard
