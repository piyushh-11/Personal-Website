import type { ReactNode } from 'react'
import { sections } from '../data/portfolio'

interface PortfolioSectionProps {
  id: keyof typeof sections
  children: ReactNode
}

export default function PortfolioSection({ id, children }: PortfolioSectionProps) {
  const { label, marker } = sections[id]
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      className={`route route-${id} directory-section`}
      aria-labelledby={headingId}
      tabIndex={-1}
    >
      <h2 id={headingId}>
        <span className="route-marker" aria-hidden="true">{marker}</span>
        {label}
      </h2>
      {children}
    </section>
  )
}
