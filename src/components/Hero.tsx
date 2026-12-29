import { resolveAsset } from '../utils/resolveAsset'

const contacts = [
  { href: 'https://github.com/p4ulbr4dl3y', label: 'github' },
  { href: 'https://huggingface.co/p4ulbr4dl3y', label: 'hugging face' },
  { href: 'https://t.me/p4ulbr4dl3y', label: 'telegram' },
]

export function Hero() {
  return (
    <section className="section hero-section" id="about" aria-labelledby="hero-name">
      <div className="container">
        <div className="hero">
          <div className="hero__text">
            <h1 className="hero__name" id="hero-name">
              Егор Суровцев
            </h1>
            <p className="hero__role">
              ML-инженер · computer vision · recsys · LLM-агенты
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

            <ul className="contacts">
              {contacts.map(contact => (
                <li key={contact.href}>
                  <a href={contact.href} target="_blank" rel="noopener noreferrer">
                    {contact.label}
                    <span className="arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <img
            src={resolveAsset('/assets/avatar.webp')}
            alt="Егор Суровцев"
            className="portrait"
            width={148}
            height={148}
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
