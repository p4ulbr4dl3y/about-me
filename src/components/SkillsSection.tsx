import { skillGroups } from '../data/skills'
import { resolveAsset } from '../utils/resolveAsset'

export function SkillsSection() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <h2 className="section-title" id="skills-title">
          skills
        </h2>

        {skillGroups.map(group => (
          <div className="skills-row" key={group.id}>
            <h3 className="skills-row__label">{group.label}</h3>
            <ul className="skill-list">
              {group.skills.map(skill => (
                <li className="skill" key={skill.icon}>
                  <img
                    src={resolveAsset(skill.icon)}
                    alt=""
                    aria-hidden="true"
                    width={16}
                    height={16}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
