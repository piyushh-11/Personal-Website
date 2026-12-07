import { useEffect } from 'react'
import Navbar from './components/Navbar'
import About from './sections/About'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

export default function App() {
  useEffect(() => {
    // A direct fragment link can load before React renders its target.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView()
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="site-width directory" tabIndex={-1}>
        <About />
        <Experience />
        <Contact />
      </main>
    </>
  )
}
