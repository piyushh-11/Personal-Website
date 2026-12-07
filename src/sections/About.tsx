import PortfolioSection from '../components/PortfolioSection'
import { about } from '../data/portfolio'

export default function About() {
  return (
    <PortfolioSection id="about">
      <p className="about-copy">{about.personal}</p>
    </PortfolioSection>
  )
}
