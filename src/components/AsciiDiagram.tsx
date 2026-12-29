import { useState, useEffect, useRef } from 'react'
import { resolveAsset } from '../utils/resolveAsset'

interface AsciiDiagramProps {
  file: string
  title: string
}

export function AsciiDiagram({ file, title }: AsciiDiagramProps) {
  const [content, setContent] = useState<string>('')
  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const expandBtnRef = useRef<HTMLButtonElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!visible || loaded) return
    const controller = new AbortController()
    fetch(resolveAsset(`/assets/diagrams/${file}`), { signal: controller.signal })
      .then(res => res.text())
      .then(text => {
        const cleaned = text
          .split('\n')
          .map(line => line.trimEnd())
          .join('\n')
          .trimEnd()
        setContent(cleaned)
        setLoaded(true)
      })
      .catch(err => {
        if (controller.signal.aborted) return
        setContent('Не удалось загрузить диаграмму')
        setLoaded(true)
        console.error('AsciiDiagram fetch failed:', err)
      })
    return () => controller.abort()
  }, [file, visible, loaded])

  useEffect(() => {
    if (!expanded) return
    const expandButton = expandBtnRef.current
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      expandButton?.focus({ preventScroll: true })
    }
  }, [expanded])

  const diagramTitle = title.replace(/\.txt$/, '')

  return (
    <div className="ascii-diagram">
      <button
        type="button"
        className="ascii-diagram-toggle"
        onClick={() => setVisible(v => !v)}
        aria-expanded={visible}
      >
        <span className="diagram-title">{title}</span>
        <span className="diagram-toggle-state" aria-hidden="true">
          {visible ? 'скрыть' : 'показать'}
        </span>
      </button>

      {visible && (
        <div className="ascii-diagram-content">
          <div className="ascii-diagram-toolbar">
            <button
              ref={expandBtnRef}
              type="button"
              className="diagram-expand"
              onClick={() => setExpanded(true)}
            >
              развернуть
            </button>
          </div>
          <pre tabIndex={0} aria-label={`Схема ${diagramTitle}`}>
            {loaded ? content : 'Загрузка…'}
          </pre>
        </div>
      )}

      {expanded && (
        <div
          className="diagram-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Схема ${diagramTitle}`}
          onClick={e => {
            if (e.target === e.currentTarget) setExpanded(false)
          }}
        >
          <div className="diagram-panel">
            <div className="diagram-panel__bar">
              <code>{diagramTitle}</code>
              <button
                ref={closeBtnRef}
                type="button"
                className="diagram-close"
                onClick={() => setExpanded(false)}
              >
                закрыть
              </button>
            </div>
            <pre>{content}</pre>
          </div>
        </div>
      )}
    </div>
  )
}
