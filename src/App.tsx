import { useEffect } from 'react'
import { LightboxProvider } from './components/LightboxContext'
import { SiteHeader } from './components/SiteHeader'
import { Hero } from './components/Hero'
import { AwardsSection } from './components/AwardsSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SiteFooter } from './components/SiteFooter'
import { Lightbox } from './components/Lightbox'
import { ScrollToTop } from './components/ScrollToTop'
import { RevealSection } from './components/RevealSection'

function App() {
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    const target = hash ? document.getElementById(hash) : null

    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }))
    } else {
      window.scrollTo(0, 0)
    }
  }, [])

  return (
    <LightboxProvider>
      <a className="skip-link" href="#main">
        перейти к содержимому
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <RevealSection>
          <Hero />
        </RevealSection>
        <RevealSection delay={80}>
          <AwardsSection />
        </RevealSection>
        <RevealSection delay={80}>
          <SkillsSection />
        </RevealSection>
        <RevealSection delay={80}>
          <ProjectsSection />
        </RevealSection>
      </main>

      <SiteFooter />

      <Lightbox />
      <ScrollToTop />
    </LightboxProvider>
  )
}

export default App
