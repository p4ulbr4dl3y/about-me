import { useState, type ReactNode } from 'react'
import { useLightboxActions } from './useLightbox'
import { resolveAsset } from '../utils/resolveAsset'

interface ImageWithLightboxProps {
  src: string
  alt: string
  caption?: ReactNode
  width: number
  height: number
}

export function ImageWithLightbox({ src, alt, caption, width, height }: ImageWithLightboxProps) {
  const { openLightbox } = useLightboxActions()
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const resolvedSrc = resolveAsset(src)
  const loaded = loadedSrc === resolvedSrc
  const failed = failedSrc === resolvedSrc

  return (
    <div
      className="inference-item"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <button
        type="button"
        className="image-wrapper"
        aria-label={`Увеличить изображение: ${alt}`}
        onClick={(e) => openLightbox(resolvedSrc, alt, caption ?? null, e.currentTarget)}
      >
        {!loaded && <div className="image-skeleton" aria-hidden="true" />}
        {failed && <span className="sr-only">Не удалось загрузить изображение</span>}
        <img
          src={resolvedSrc}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          onLoad={() => {
            setFailedSrc(null)
            setLoadedSrc(resolvedSrc)
          }}
          onError={() => {
            setFailedSrc(resolvedSrc)
            setLoadedSrc(resolvedSrc)
          }}
          style={{ opacity: loaded && !failed ? 1 : 0, transition: 'opacity 0.3s ease' }}
        />
      </button>
      {caption && <div className="inference-caption">{caption}</div>}
    </div>
  )
}
