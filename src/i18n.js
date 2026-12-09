import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ko from './locales/ko.json'
import en from './locales/en.json'
import ja from './locales/ja.json'

const supported = ['ko', 'en', 'ja']
const saved = localStorage.getItem('lang')
const lang = supported.includes(saved) ? saved : 'ko'

i18n.use(initReactI18next).init({
  resources: { ko: { translation: ko }, en: { translation: en }, ja: { translation: ja } },
  lng: lang,
  supportedLngs: supported,
  fallbackLng: 'ko',
  interpolation: { escapeValue: false }
})
document.documentElement.lang = lang
i18n.on('languageChanged', (language) => {
  localStorage.setItem('lang', language)
  document.documentElement.lang = language
})
export default i18n
