import { skillGroups } from '../data/skills'
import { resolveAsset } from '../utils/resolveAsset'

const totalSkills = skillGroups.reduce((sum, group) => sum + group.skills.length, 0)

export function SkillsSection() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title" id="skills-title">
            <span className="sigil" aria-hidden="true">//</span>skills
          </h2>
          <p className="section-meta">{totalSkills} инструментов · 3 слоя</p>
        </div>

        <div className="skills-groups">
          {skillGroups.map(group => (
            <div className="skill-group" key={group.id}>
              <h3 className="skill-group__label">{group.label}</h3>
              <ul className="skill-list">
                {group.skills.map(skill => (
                  <li className="skill-card" key={skill.icon}>
                    <img
                      src={resolveAsset(skill.icon)}
                      alt=""
                      aria-hidden="true"
                      width={18}
                      height={18}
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
      </div>
    </section>
  )
}
