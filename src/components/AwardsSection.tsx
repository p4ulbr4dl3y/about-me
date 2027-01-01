import { awards } from '../data/awards'
import { useLightboxActions } from './useLightbox'
import { resolveAsset } from '../utils/resolveAsset'

export function AwardsSection() {
  const { openLightbox } = useLightboxActions()

  return (
    <section className="awards-section" id="awards">
      <div className="awards-content">
        <h2 className="section-title">awards</h2>

        <div className="awards-card">
          <div className="awards-list">
            {awards.map((award) => (
              <button
                key={award.id}
                type="button"
                className="award-row"
                onClick={(e) =>
                  openLightbox(
                    resolveAsset(award.certificateSrc),
                    award.certificateAlt,
                    null,
                    e.currentTarget,
                  )
                }
                aria-label={`Открыть скан: ${award.title}, ${award.year}, ${award.rank}`}
              >
                <span className="award-year">{award.year}</span>
                <span className="award-rank">
                  <span className="award-bracket" aria-hidden="true">[</span>
                  {award.rank}
                  <span className="award-bracket" aria-hidden="true">]</span>
                </span>
                <span className="award-title">{award.title}</span>
                <span className="award-arrow" aria-hidden="true">⤢</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
