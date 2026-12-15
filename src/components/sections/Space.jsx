import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import { image } from '../../data/assets'

export default function Space() {
  const { t } = useTranslation()

  const items = t('space.items', {
    returnObjects: true
  })

  return (
    <section
      className="section space"
      id="space"
      data-theme="dark"
    >
      <div className="inner">

        <SectionTitle
          label={t('space.label')}
          title={t('space.title')}
          desc={t('space.desc')}
        />

        <div className="space-features">

          {items.map((item, i) => {
            const isFirst = i === 0

            const imageName = isFirst
              ? 'space-01-green-curtain.png'
              : 'space-02-dessert-installation.png'

            const imageWidth = isFirst ? 849 : 830
            const imageHeight = isFirst ? 528 : 494

            const link = isFirst
              ? 'https://www.nudake.com/kr/ko'
              : '#projects'

            return (
              <article
                key={item.label}
                className={`feature feature-${i}`}
              >
                <img
                  src={image(imageName)}
                  alt={item.label}
                  width={imageWidth}
                  height={imageHeight}
                  loading="lazy"
                />

                <div className="feature-copy">

                  <p className="eyebrow">
                    {item.label}
                  </p>

                  <h3>{item.title}</h3>

                  <p>{item.desc}</p>

                  <Button href={link}>
                    {item.button} ↗
                  </Button>

                </div>
              </article>
            )
          })}

        </div>

      </div>
    </section>
  )
}