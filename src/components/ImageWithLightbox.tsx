import { useState, type ReactNode } from 'react'
import { useLightbox } from './useLightbox'
import { resolveAsset } from '../utils/resolveAsset'
import type { LightboxItem } from './lightboxContextValue'

interface GalleryImage {
  src: string
  alt: string
  poster?: string
  caption?: ReactNode
}

interface ImageWithLightboxProps {
  src: string
  alt: string
  caption?: ReactNode
  fullWidth?: boolean
  width?: number
  height?: number
  /** Первый кадр: показывается вместо автозапуска анимированного демо */
  poster?: string
  gallery?: GalleryImage[]
  index?: number
}

export function ImageWithLightbox({
  src,
  alt,
  caption,
  fullWidth,
  width,
  height,
  poster,
  gallery,
  index = 0,
}: ImageWithLightboxProps) {
  const { openLightbox } = useLightbox()
  const [loaded, setLoaded] = useState(false)
  const resolvedSrc = resolveAsset(src)
  const inlineSrc = resolveAsset(poster ?? src)

  const open = () => {
    const items: LightboxItem[] | undefined = gallery?.map(image => ({
      src: resolveAsset(image.src),
      alt: image.alt,
      caption: image.caption,
    }))
    openLightbox(resolvedSrc, alt, caption ?? null, items, index)
  }

  return (
    <div className={`inference-item${fullWidth ? ' inference-item-full' : ''}`}>
      <button
        type="button"
        className="image-wrapper"
        aria-label={poster ? `Открыть демо: ${alt}` : `Увеличить изображение: ${alt}`}
        onClick={open}
      >
        {!loaded && <span className="image-skeleton" aria-hidden="true" />}
        <img
          src={inlineSrc}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
        />
        {poster && (
          <span className="demo-badge" aria-hidden="true">
            ▶ demo
          </span>
        )}
      </button>
      {caption && <div className="inference-caption">{caption}</div>}
    </div>
  )
}
