import { useState, useEffect, useCallback, useRef } from 'react'
import { projects } from '../data/projects'
import { motionBehavior } from '../utils/motion'

export function ProjectsNav() {
  const [activeId, setActiveId] = useState<string>(projects[0]?.id || '')
  const navRef = useRef<HTMLElement>(null)
  const navListRef = useRef<HTMLUListElement>(null)
  const isProgrammaticScroll = useRef(false)
  const scrollTimeout = useRef<number | null>(null)
  const removeScrollEnd = useRef<(() => void) | null>(null)
  const frameRef = useRef<number | null>(null)

  const finishProgrammaticScroll = useCallback(() => {
    if (scrollTimeout.current !== null) {
      window.clearTimeout(scrollTimeout.current)
      scrollTimeout.current = null
    }
    removeScrollEnd.current?.()
    removeScrollEnd.current = null
    isProgrammaticScroll.current = false
  }, [])

  useEffect(() => {
    const updateActive = () => {
      if (isProgrammaticScroll.current || projects.length === 0) return

      let current = projects[0].id
      const doc = document.documentElement

      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) {
        current = projects[projects.length - 1].id
      } else {
        const nav = navRef.current
        const navHeight = nav ? nav.getBoundingClientRect().height : 0
        const navOffset = window.innerWidth <= 960 ? navHeight + 24 : 160
        for (const p of projects) {
          const el = document.getElementById(p.id)
          if (el && el.getBoundingClientRect().top <= navOffset) {
            current = p.id
          }
        }
      }

      setActiveId(prev => (prev === current ? prev : current))
    }

    const handleScroll = () => {
      if (isProgrammaticScroll.current || frameRef.current !== null) return
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null
        updateActive()
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    updateActive()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
    }
  }, [])

  useEffect(() => () => finishProgrammaticScroll(), [finishProgrammaticScroll])

  // Auto-scroll horizontal chips on mobile when activeId changes (without scrolling window)
  useEffect(() => {
    const list = navListRef.current
    if (!list || window.innerWidth > 960) return

    const activeLink = list.querySelector<HTMLElement>('.projects-nav-link.active')
    if (!activeLink) return

    const listRect = list.getBoundingClientRect()
    const linkRect = activeLink.getBoundingClientRect()
    const gap = 16
    const isFullyVisible =
      linkRect.left >= listRect.left + gap && linkRect.right <= listRect.right - gap

    if (isFullyVisible) return

    const targetScrollLeft =
      list.scrollLeft + (linkRect.left - listRect.left) - listRect.width / 2 + linkRect.width / 2

    list.scrollTo({ left: targetScrollLeft, behavior: motionBehavior() })
  }, [activeId])

  const handleItemClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault()
      const el = document.getElementById(id)
      if (!el) return

      finishProgrammaticScroll()
      isProgrammaticScroll.current = true
      setActiveId(id)

      const onScrollEnd = () => finishProgrammaticScroll()
      window.addEventListener('scrollend', onScrollEnd, { once: true })
      removeScrollEnd.current = () => window.removeEventListener('scrollend', onScrollEnd)
      scrollTimeout.current = window.setTimeout(finishProgrammaticScroll, 1200)

      window.history.replaceState(null, '', `#${id}`)
      el.scrollIntoView({ behavior: motionBehavior(), block: 'start' })
    },
    [finishProgrammaticScroll],
  )

  return (
    <nav className="projects-nav" aria-label="Навигация по проектам" ref={navRef}>
      <div className="projects-nav-header" aria-hidden="true">навигация</div>
      <ul className="projects-nav-list" ref={navListRef}>
        {projects.map(project => {
          const isActive = project.id === activeId
          return (
            <li key={project.id} className="projects-nav-item">
              <a
                href={`#${project.id}`}
                className={`projects-nav-link ${isActive ? 'active' : ''}`}
                onClick={(e) => handleItemClick(e, project.id)}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="projects-nav-prefix" aria-hidden="true">{isActive ? '❯' : '·'}</span>
                <span className="projects-nav-title">{project.title}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
