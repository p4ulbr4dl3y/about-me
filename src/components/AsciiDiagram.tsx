import { useState, useEffect, useId } from 'react'
import { resolveAsset } from '../utils/resolveAsset'

interface AsciiDiagramProps {
  file: string
  title: string
}

type LoadStatus = 'idle' | 'loading' | 'ready' | 'error'

export function AsciiDiagram({ file, title }: AsciiDiagramProps) {
  const [content, setContent] = useState<string>('')
  const [visible, setVisible] = useState(false)
  const [status, setStatus] = useState<LoadStatus>('idle')
  const contentId = useId()

  useEffect(() => {
    if (!visible) return
    const controller = new AbortController()

    fetch(resolveAsset(`/assets/diagrams/${file}`), { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.text()
      })
      .then(text => {
        if (controller.signal.aborted) return
        const cleaned = text
          .split('\n')
          .map(line => line.trimEnd())
          .join('\n')
          .trimEnd()
        setContent(cleaned)
        setStatus('ready')
      })
      .catch(err => {
        if (controller.signal.aborted) return
        setContent('Ошибка загрузки диаграммы')
        setStatus('error')
        console.error('AsciiDiagram fetch failed:', err)
      })

    return () => controller.abort()
  }, [file, visible])

  const handleToggle = () => {
    const next = !visible
    setVisible(next)
    if (next) {
      setStatus('loading')
      setContent('')
    }
  }

  const isLoading = status === 'idle' || status === 'loading'
  const preText = status === 'ready' || status === 'error' ? content : 'Загрузка...'
  const liveMessage = !visible
    ? ''
    : status === 'ready'
      ? 'Диаграмма загружена'
      : status === 'error'
        ? 'Ошибка загрузки диаграммы'
        : 'Загрузка диаграммы'

  return (
    <div className="ascii-diagram">
      <button
        type="button"
        className="ascii-diagram-toggle"
        onClick={handleToggle}
        aria-expanded={visible}
        aria-controls={contentId}
      >
        <span className="diagram-title">{title}</span>
        <span className="diagram-toggle-state" aria-hidden="true">{visible ? 'скрыть' : 'показать'}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {liveMessage}
      </span>
      <div
        id={contentId}
        className="ascii-diagram-content"
        hidden={!visible}
        aria-busy={visible && isLoading}
      >
        <pre tabIndex={0} role="region" aria-label={`Диаграмма: ${title}`}>
          {preText}
        </pre>
      </div>
    </div>
  )
}
