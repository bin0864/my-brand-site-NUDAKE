import { useTranslation } from 'react-i18next'
export default function Language() {
  const { i18n } = useTranslation()
  return <div className="lang" aria-label="Language">{[['ko','KOR','한국어'],['en','ENG','English'],['ja','JPN','日本語']].map(([code,label,name]) => <button type="button" key={code} lang={code} aria-label={name} aria-pressed={i18n.resolvedLanguage === code} className={i18n.resolvedLanguage === code ? 'active' : ''} onClick={() => i18n.changeLanguage(code)}>{label}</button>)}</div>
}
