import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectsNav } from './ProjectsNav'

export function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <h2 className="section-title" id="projects-title">
          projects
        </h2>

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
