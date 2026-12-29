import type { Project } from '../data/projects'
import { AsciiDiagram } from './AsciiDiagram'
import { ImageWithLightbox } from './ImageWithLightbox'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const gallery = project.images ?? []

  return (
    <article className="project-card" id={project.id} aria-labelledby={`${project.id}-title`}>
      <div className="project-header">
        <h3 className="project-title" id={`${project.id}-title`}>
          <span className="caret" aria-hidden="true">❯</span>
          <span>{project.title}</span>
        </h3>
        {project.tags && project.tags.length > 0 && (
          <ul className="project-tags" aria-label="Стек проекта">
            {project.tags.map(tag => (
              <li key={tag} className="project-tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="project-info-side">
        <div className="project-full-desc">
          {project.description.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
          {project.descriptionHtml && (
            <p dangerouslySetInnerHTML={{ __html: project.descriptionHtml }} />
          )}
        </div>

        {project.diagrams?.map(diagram => (
          <AsciiDiagram key={diagram.file} file={diagram.file} title={diagram.title} />
        ))}

        {project.images && project.images.length > 0 && (
          <div className="inference-gallery">
            {project.images.map((image, index) => (
              <ImageWithLightbox
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                poster={image.poster}
                fullWidth={image.fullWidth}
                gallery={gallery}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
