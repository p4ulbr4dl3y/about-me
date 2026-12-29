const sections = [
  { id: 'about', label: 'about' },
  { id: 'awards', label: 'awards' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
]

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#about" aria-label="Егор Суровцев — в начало страницы">
          <span className="brand__sigil" aria-hidden="true">~$</span>
          <span className="brand__path">
            egor<span className="brand__host">@portfolio</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Разделы страницы">
          {sections.map(section => (
            <a key={section.id} className="site-nav__link" href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
        </nav>

        <a
          className="nav-cta"
          href="https://t.me/p4ulbr4dl3y"
          target="_blank"
          rel="noopener noreferrer"
        >
          написать
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}
