const contacts = [
  { href: 'https://t.me/p4ulbr4dl3y', label: 'telegram' },
  { href: 'https://github.com/p4ulbr4dl3y', label: 'github' },
  { href: 'https://huggingface.co/p4ulbr4dl3y', label: 'hugging face' },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Егор Суровцев</p>
        <ul className="footer-contacts">
          {contacts.map(contact => (
            <li key={contact.href}>
              <a href={contact.href} target="_blank" rel="noopener noreferrer">
                {contact.label}
                <span className="arrow" aria-hidden="true"> ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
