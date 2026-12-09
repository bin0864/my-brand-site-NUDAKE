import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import Language from '../common/Language'
export default function Footer() {
  const { t } = useTranslation()
  const [message, setMessage] = useState(false)
  const menus = t('footer.menus', { returnObjects: true })
  const links = ['https://www.nudake.com/kr/ko','https://www.nudake.com/kr/ko','https://www.instagram.com/nudake/']
  return <footer className="footer"><div className="inner">
    <div className="footer-top"><div className="footer-brand"><Logo /><p>{t('footer.slogan')}</p><div className="footer-links">{menus.map((m,i) => <a key={i} href={links[i]}>{m}</a>)}</div><Language /></div>
    <div className="newsletter"><h2>{t('footer.title')}</h2><form onSubmit={e => { e.preventDefault(); setMessage(true) }}><input type="email" required aria-label={t('footer.email')} placeholder={t('footer.email')} onChange={() => setMessage(false)} /><button type="submit">{t('footer.subscribe')} ↗</button></form>{message && <p className="newsletter-status" role="status">{t('footer.demo')}</p>}</div></div>
    <div className="footer-legal"><p>{t('footer.address')}</p><p>{t('footer.privacy')} · {t('footer.terms')} | {t('footer.copy')}</p></div>
  </div></footer>
}
