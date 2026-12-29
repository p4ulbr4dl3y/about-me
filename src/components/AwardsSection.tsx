import { awards } from '../data/awards'
import { useLightbox } from './useLightbox'
import { resolveAsset } from '../utils/resolveAsset'

export function AwardsSection() {
  const { openLightbox } = useLightbox()

  return (
    <section className="section awards-section" id="awards" aria-labelledby="awards-title">
      <div className="container">
        <h2 className="section-title" id="awards-title">
          awards
        </h2>

        <ul className="awards-list">
          {awards.map(award => (
            <li key={award.id}>
              <button
                type="button"
                className="award-row"
                onClick={() =>
                  openLightbox(resolveAsset(award.certificateSrc), award.certificateAlt)
                }
              >
                <span className="award-year">{award.year}</span>
                <span className="award-rank">{award.rank}</span>
                <span className="award-title">{award.title}</span>
                <span className="award-hint" aria-hidden="true">↗</span>
                <span className="visually-hidden">— открыть скан диплома</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
