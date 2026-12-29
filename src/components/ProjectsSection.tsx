import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectsNav } from './ProjectsNav'

export function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title" id="projects-title">
            <span className="sigil" aria-hidden="true">//</span>projects
          </h2>
          <p className="section-meta">{projects.length} проектов · 2023–2026</p>
        </div>

        <div className="projects-layout">
          <div className="projects-list">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <ProjectsNav />
        </div>
      </div>
    </section>
  )
}
