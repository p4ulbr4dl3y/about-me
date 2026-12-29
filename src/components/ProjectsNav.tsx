import { useState, useEffect, useCallback, useRef } from 'react'
import { projects } from '../data/projects'
import { scrollBehavior } from '../utils/motion'

export function ProjectsNav() {
  const [activeId, setActiveId] = useState<string>(projects[0]?.id || '')
  const navListRef = useRef<HTMLUListElement>(null)
  const isProgrammaticScroll = useRef(false)
  const scrollTimeout = useRef<number | null>(null)

  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (isProgrammaticScroll.current) return

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (isProgrammaticScroll.current) {
            ticking = false
            return
          }
          let current = projects[0]?.id || ''
          const navOffset = window.innerWidth <= 960 ? 150 : 180
          for (const project of projects) {
            const el = document.getElementById(project.id)
            if (el && el.getBoundingClientRect().top <= navOffset) {
              current = project.id
            }
          }
          setActiveId(current)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimeout.current !== null) {
        window.clearTimeout(scrollTimeout.current)
      }
    }
  }, [])

  const isInitialMount = useRef(true)

  // Keep the active chip in view on mobile without scrolling the page
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }

    const list = navListRef.current
    if (!list || window.innerWidth > 960) return

    const activeBtn = list.querySelector<HTMLElement>('.projects-nav-link.active')
    if (!activeBtn) return

    const listRect = list.getBoundingClientRect()
    const btnRect = activeBtn.getBoundingClientRect()
    const targetScrollLeft =
      list.scrollLeft + (btnRect.left - listRect.left) - listRect.width / 2 + btnRect.width / 2

    list.scrollTo({ left: targetScrollLeft, behavior: scrollBehavior() })
  }, [activeId])

  const handleItemClick = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    isProgrammaticScroll.current = true
    setActiveId(id)

    el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
    window.history.replaceState(null, '', `#${id}`)

    if (scrollTimeout.current !== null) {
      window.clearTimeout(scrollTimeout.current)
    }
    scrollTimeout.current = window.setTimeout(() => {
      isProgrammaticScroll.current = false
    }, 800)
  }, [])

  return (
    <nav className="projects-nav" aria-label="Навигация по проектам">
      <span className="projects-nav__label" aria-hidden="true">// индекс</span>
      <ul className="projects-nav-list" ref={navListRef}>
        {projects.map(project => {
          const isActive = project.id === activeId
          return (
            <li key={project.id} className="projects-nav-item">
              <button
                type="button"
                className={`projects-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => handleItemClick(project.id)}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="projects-nav-prefix" aria-hidden="true">❯</span>
                <span className="projects-nav-title">{project.title}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
