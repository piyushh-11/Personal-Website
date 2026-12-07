import { about, sections } from '../data/portfolio'

export default function Navbar() {
  return (
    <header id="home" className="site-header">
      <div className="site-width sign">
        <div className="site-identity">
          <h1>{about.name}</h1>
          <p>{about.affiliation}</p>
        </div>
        <nav className="primary-nav" aria-label="Primary navigation">
          {Object.entries(sections).map(([id, section]) => (
            <a className={`route route-${id}`} href={`#${id}`} key={id}>
              <span className="route-marker" aria-hidden="true">{section.marker}</span>
              {section.label}
              <span className="direction" aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
