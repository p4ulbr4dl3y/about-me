import { resolveAsset } from '../utils/resolveAsset'

const contacts = [
  { href: 'https://github.com/p4ulbr4dl3y', label: 'GitHub', icon: '/assets/icons/github.svg' },
  { href: 'https://huggingface.co/p4ulbr4dl3y', label: 'Hugging Face', icon: '/assets/icons/huggingface.svg' },
  { href: 'https://t.me/p4ulbr4dl3y', label: 'Telegram', icon: '/assets/icons/telegram.svg' },
]

export function Hero() {
  return (
    <section className="section hero-section" id="about" aria-labelledby="hero-name">
      <div className="container">
        <div className="hero-window">
          <div className="window-bar">
            <span className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="window-path">
              <span className="prompt">me@portfolio:~$</span> whoami
            </span>
            <span className="window-tag" aria-hidden="true">
              zsh
            </span>
          </div>

          <div className="hero-body">
            <div className="hero-text">
              <h1 className="hero-name" id="hero-name">
                Егор Суровцев
              </h1>
              <p className="hero-role">
                ML-инженер
                <span className="sep" aria-hidden="true">·</span>
                computer vision
                <span className="sep" aria-hidden="true">·</span>
                recsys
                <span className="sep" aria-hidden="true">·</span>
                LLM-агенты
              </p>

              <div className="bio">
                <p>Привет! Я Егор :)</p>
                <p>
                  Пишу код с 2019 года: прошёл путь от простых скриптов и ботов до
                  бэкенд-архитектуры и машинного обучения.
                </p>
                <p>
                  Учусь на 4 курсе САФУ — «Интеллектуальные системы и машинное
                  обучение».
                </p>
                <p>
                  Специализируюсь на внедрении ML в реальные сервисы: строю надёжные
                  пайплайны, работаю с большими моделями и вывожу их в прод.
                </p>
              </div>

              <div className="hero-contacts">
                {contacts.map(contact => (
                  <a
                    key={contact.href}
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    <img
                      src={resolveAsset(contact.icon)}
                      alt=""
                      aria-hidden="true"
                      className="contact-icon"
                      width={16}
                      height={16}
                    />
                    <span>{contact.label}</span>
                    <span className="contact-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="avatar-container">
              <img
                src={resolveAsset('/assets/avatar.webp')}
                alt="Егор Суровцев"
                className="avatar"
                loading="eager"
                width={168}
                height={168}
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
