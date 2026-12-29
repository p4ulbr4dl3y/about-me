const links = [
  { href: 'https://t.me/p4ulbr4dl3y', label: 'telegram' },
  { href: 'https://github.com/p4ulbr4dl3y', label: 'github' },
  { href: 'https://huggingface.co/p4ulbr4dl3y', label: 'hugging face' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-kicker">
              <span className="footer-dot" aria-hidden="true" />
              статус: открыт к предложениям
            </p>
            <h2 className="footer-title">Нужен ML-инженер, который доводит до прода?</h2>
            <p className="footer-text">
              Пишите в Telegram — отвечу в тот же день. Резюме и детали по любому
              проекту пришлю по запросу.
            </p>
          </div>

          <div className="footer-actions">
            <a
              className="btn btn--primary"
              href="https://t.me/p4ulbr4dl3y"
              target="_blank"
              rel="noopener noreferrer"
            >
              написать в telegram
              <span aria-hidden="true">↗</span>
            </a>
            <a
              className="btn btn--ghost"
              href="https://github.com/p4ulbr4dl3y"
              target="_blank"
              rel="noopener noreferrer"
            >
              github
            </a>
          </div>
        </div>

        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Егор Суровцев</span>
          <span>React 19 · Vite · без аналитики и трекеров</span>
          <span>
            {links.map((link, i) => (
              <span key={link.href}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  )
}
