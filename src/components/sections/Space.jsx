import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import { image } from '../../data/assets'
export default function Space() {
  const { t } = useTranslation()
  const items = t('space.items', { returnObjects:true })
  return <section className="section space" id="space" data-theme="dark"><div className="inner">
    <SectionTitle label={t('space.label')} title={t('space.title')} desc={t('space.desc')} />
    <div className="space-features">{items.map((item,i) => <article key={item.label} className={'feature feature-' + i}><img src={image(i === 0 ? 'space-01-green-curtain.png' : 'space-02-dessert-installation.png')} alt={item.label} width={i===0?849:830} height={i===0?528:494} loading="lazy" /><div className="feature-copy"><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.desc}</p><Button href={i===0?'https://www.nudake.com/kr/ko':'#projects'}>{item.button} ↗</Button></div></article>)}</div>
  </div></section>
}
