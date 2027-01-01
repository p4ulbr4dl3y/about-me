import { useEffect, useRef, useState } from 'react'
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
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
  }, [])

  const handleCopy = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${project.id}`
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = url
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      textarea.remove()
    }
    setCopied(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="project-card" id={project.id}>
      <div className="project-header">
        <div className="project-title-area">
          <h3>
            <a className="project-permalink" href={`#${project.id}`}>
              {project.title}
            </a>
          </h3>
          <button
            type="button"
            className={`project-copy-link${copied ? ' is-copied' : ''}`}
            onClick={handleCopy}
            aria-label={`Копировать ссылку на проект ${project.title}`}
          >
            {copied ? 'скопировано ✓' : 'копировать ссылку'}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Ссылка скопирована' : ''}
          </span>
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
