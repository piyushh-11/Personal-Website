import PortfolioSection from '../components/PortfolioSection'
import { contact } from '../data/portfolio'

export default function Contact() {
  return (
    <PortfolioSection id="contact">
      <div className="contact-links">
        <a href={`mailto:${contact.email}`}>
          Email <span aria-hidden="true">↗</span>
        </a>
        {contact.socials.map((social) => (
          <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer">
            {social.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </PortfolioSection>
  )
}
