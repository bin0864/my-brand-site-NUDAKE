import { useTranslation } from 'react-i18next'
import Button from '../common/Button'
import { number } from '../../data/assets'
export default function About() {
  const { t } = useTranslation()
  const values = t('about.values', { returnObjects: true })
  return <section className="section about" id="about" data-theme="light"><div className="inner">
    <p className="eyebrow">{t('about.label')}</p><span className="section-marker" />
    <div className="about-grid"><div><h2>{t('about.title')}</h2><Button href="#dessert" variant="solid">{t('about.button')} ↗</Button></div><div className="about-story"><h3>{t('about.subtitle')}</h3><p>{t('about.desc')}</p></div></div>
    <div className="values">{values.map((item,i) => <div className="value" key={item.name}><span>{number(i)}</span><div><h3>{item.name}</h3><p>{item.desc}</p></div></div>)}</div>
  </div></section>
}
