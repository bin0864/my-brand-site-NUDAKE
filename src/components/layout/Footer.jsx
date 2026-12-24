import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import Language from '../common/Language'

const links = ['#about', '#space', '#projects']

export default function Footer() {
  const { t } = useTranslation()

  const [message, setMessage] = useState(false)

  const menus = t('footer.menus', {
    returnObjects: true
  })

  const handleSubmit = e => {
    e.preventDefault()
    setMessage(true)
  }

  const handleChange = () => {
    setMessage(false)
  }

  return (
    <footer className="footer">
      <div className="inner">

        <div className="footer-top">

          <div className="footer-brand">

            <Logo />

            <p lang="en">{t('footer.slogan')}</p>

            <nav
              className="footer-links"
              aria-label={t('header.navigation')}
            >
              {menus.map((menu, i) => (
                <a
                  key={links[i]}
                  href={links[i]}
                >
                  {menu}
                </a>
              ))}
            </nav>

          </div>

          <div className="newsletter">

            <h2>{t('footer.title')}</h2>

            <form onSubmit={handleSubmit}>

              <input
                type="email"
                required
                autoComplete="email"
                aria-label={t('footer.email')}
                aria-describedby="newsletter-hint"
                placeholder={t('footer.email')}
                onChange={handleChange}
              />

              <button type="submit">
                {t('footer.subscribe')} ↗
              </button>

            </form>

            <p
              id="newsletter-hint"
              className="newsletter-hint"
            >
              {t('footer.formHint')}
            </p>

            {message && (
              <p
                className="newsletter-status"
                role="status"
              >
                {t('footer.demo')}
              </p>
            )}

          </div>

        </div>

        <div className="footer-legal">

          <div className="footer-legal-copy">

            <p className="footer-company">
              {t('footer.brandInfo')} · {t('footer.company')}
            </p>

            <p>{t('footer.address')}</p>

            <p className="footer-notice">
              {t('footer.notice')}
            </p>

          </div>

          <div className="footer-bottom">

            <small>{t('footer.copy')}</small>

            <Language direction="up" />

          </div>

        </div>

      </div>
    </footer>
  )
}
