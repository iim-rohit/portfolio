import { useCallback, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Journey } from './components/Journey'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { Projects } from './components/Projects'
import { ScrollProgress } from './components/ScrollProgress'
import { Skills } from './components/Skills'
import { TechMarquee } from './components/TechMarquee'
import { useScrollEnhancements } from './hooks/useScrollEnhancements'

export default function App() {
  const [introDone, setIntroDone] = useState(false)
  const handleIntroComplete = useCallback(() => setIntroDone(true), [])

  useScrollEnhancements()

  return (
    <>
      <Preloader onComplete={handleIntroComplete} />

      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar />

      <main id="main-content">
        <Hero introDone={introDone} />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
