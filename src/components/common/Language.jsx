import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'ko', label: 'KOR', name: '한국어' },
  { code: 'en', label: 'ENG', name: 'English' },
  { code: 'ja', label: 'JPN', name: '日本語' }
]

export default function Language() {
  const { i18n } = useTranslation()

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code)
  }

  return (
    <div
      className="lang"
      aria-label="Language"
    >
      {languages.map(({ code, label, name }) => {
        const isActive = i18n.resolvedLanguage === code

        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-label={name}
            aria-pressed={isActive}
            className={isActive ? 'active' : ''}
            onClick={() => handleLanguageChange(code)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}