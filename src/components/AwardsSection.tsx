import { awards } from '../data/awards'
import { useLightbox } from './useLightbox'
import { resolveAsset } from '../utils/resolveAsset'

export function AwardsSection() {
  const { openLightbox } = useLightbox()

  return (
    <section className="section awards-section" id="awards" aria-labelledby="awards-title">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title" id="awards-title">
            <span className="sigil" aria-hidden="true">//</span>awards
          </h2>
          <p className="section-meta">{awards.length} подтверждений · 2025–2026</p>
        </div>

        <div className="awards-card">
          <div className="awards-list">
            {awards.map(award => (
              <button
                key={award.id}
                type="button"
                className="award-row"
                onClick={() =>
                  openLightbox(resolveAsset(award.certificateSrc), award.certificateAlt)
                }
              >
                <span className="award-year">{award.year}</span>
                <span className="award-rank">{award.rank}</span>
                <span className="award-title">{award.title}</span>
                <span className="award-arrow" aria-hidden="true">↗</span>
                <span className="visually-hidden">— открыть скан диплома</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
