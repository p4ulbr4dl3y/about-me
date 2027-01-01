import { resolveAsset } from '../utils/resolveAsset'

export function Hero() {
  return (
    <section className="hero-section" id="about">
      <div className="hero-content">
        <div className="hero-body">
          <div className="hero-text">
            <h1 tabIndex={-1}>whoami</h1>

            <div className="bio">
              <p className="bio-greeting">Привет! Я Егор :)</p>
              <p>
                Работаю ML-инженером, учусь на 4 курсе САФУ по направлению
                «Интеллектуальные системы и машинное обучение». Пишу код с 2019
                года: прошёл путь от скриптов и ботов до бэкенд-архитектуры и
                машинного обучения.
              </p>
              <p>
                Строю ML-пайплайны и вывожу модели в прод.
              </p>
            </div>

            <div className="hero-contacts">
              <a
                href="mailto:surovtsev.e@icloud.com"
                className="contact-link"
                title="surovtsev.e@icloud.com"
              >
                <img src={resolveAsset('/assets/icons/email.svg')} alt="" className="contact-icon" width="16" height="16" />
                <span>Email</span>
                <span className="sr-only">: surovtsev.e@icloud.com</span>
              </a>
              <a
                href="https://github.com/p4ulbr4dl3y"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <img src={resolveAsset('/assets/icons/github.svg')} alt="" className="contact-icon" width="16" height="16" />
                <span>GitHub</span>
                <span className="contact-arrow" aria-hidden="true">↗</span>
                <span className="sr-only"> (открывается в новой вкладке)</span>
              </a>
              <a
                href="https://huggingface.co/p4ulbr4dl3y"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <img src={resolveAsset('/assets/icons/huggingface.svg')} alt="" className="contact-icon" width="16" height="16" />
                <span>Hugging Face</span>
                <span className="contact-arrow" aria-hidden="true">↗</span>
                <span className="sr-only"> (открывается в новой вкладке)</span>
              </a>
              <a
                href="https://t.me/p4ulbr4dl3y"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <img src={resolveAsset('/assets/icons/telegram.svg')} alt="" className="contact-icon" width="16" height="16" />
                <span>Telegram</span>
                <span className="contact-arrow" aria-hidden="true">↗</span>
                <span className="sr-only"> (открывается в новой вкладке)</span>
              </a>
            </div>
          </div>
          <div className="avatar-container">
            <img
              src={resolveAsset('/assets/avatar.webp')}
              alt="Егор"
              className="avatar"
              loading="eager"
              width="180"
              height="180"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
