import type { Project } from '../data/projects'
import { AsciiDiagram } from './AsciiDiagram'
import { ImageWithLightbox } from './ImageWithLightbox'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const images = project.images ?? []
  const hasImages = images.length > 0
  const isGrid = images.length > 1 && !images[0].fullWidth

  return (
    <div className="project-card" id={project.id}>
      <div className="project-header">
        <div className="project-title-area">
          <h3>{project.title}</h3>
        </div>
        {project.tags && project.tags.length > 0 && (
          <div className="project-tags">
            {project.tags.map(tag => (
              <span key={tag} className="project-tag">
                <span className="project-tag-hash">#</span>{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="project-full-desc">
        {project.description.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </div>

      {project.diagrams?.map(diagram => (
        <AsciiDiagram key={diagram.file} file={diagram.file} title={diagram.title} />
      ))}

      {hasImages && (
        <div className={`inference-gallery ${isGrid ? 'inference-gallery-grid' : 'inference-gallery-fluid'}`}>
          {images.map(image => (
            <ImageWithLightbox
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
            />
          ))}
        </div>
      )}
    </div>
  )
}
