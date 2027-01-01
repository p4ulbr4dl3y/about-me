import { useEffect } from 'react'
import { LightboxProvider } from './components/LightboxContext'
import { Hero } from './components/Hero'
import { AwardsSection } from './components/AwardsSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { Lightbox } from './components/Lightbox'
import { ScrollToTop } from './components/ScrollToTop'
import { RevealSection } from './components/RevealSection'

function App() {
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash) {
      let id = hash
      try {
        id = decodeURIComponent(hash)
      } catch {
        // keep raw hash
      }
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  return (
    <LightboxProvider>
      <main>
        <RevealSection>
          <Hero />
        </RevealSection>
        <RevealSection delay={100}>
          <AwardsSection />
        </RevealSection>
        <RevealSection delay={100}>
          <SkillsSection />
        </RevealSection>
        <RevealSection delay={100}>
          <ProjectsSection />
        </RevealSection>
      </main>
      <Lightbox />
      <ScrollToTop />
    </LightboxProvider>
  )
}

export default App
