import PortfolioSection from '../components/PortfolioSection'
import { experiences } from '../data/portfolio'

export default function Experience() {
  return (
    <PortfolioSection id="experience">
      <ul className="experience-list" role="list">
        {experiences.map((experience) => (
          <li className="experience-item" key={`${experience.company}-${experience.period}`}>
            <strong>{experience.company}</strong>
            <span className="experience-focus">{experience.focus}</span>
            <span className="experience-period">{experience.period}</span>
          </li>
        ))}
      </ul>
    </PortfolioSection>
  )
}
