import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import { image } from '../../data/assets'

export default function Space() {
  const { t } = useTranslation()

  const sectionRef = useRef(null)

  const [visible, setVisible] = useState([])
  const [motionReady, setMotionReady] = useState(false)

  const items = t('space.items', {
    returnObjects: true
  })

  useEffect(() => {
    if (
      !sectionRef.current ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const features = sectionRef.current.querySelectorAll('.feature')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return

          const index = Number(entry.target.dataset.index)

          setVisible(prev =>
            prev.includes(index) ? prev : [...prev, index]
          )

          observer.unobserve(entry.target)
        })
      },
      {
        threshold: 0.15
      }
    )

    setMotionReady(true)

    features.forEach(feature => {
      observer.observe(feature)
    })

    return () => observer.disconnect()
  }, [])

  const revealFeature = index => {
    setVisible(prev =>
      prev.includes(index) ? prev : [...prev, index]
    )
  }

  return (
    <section
      ref={sectionRef}
      className={`section space ${motionReady ? 'motion-ready' : ''}`}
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
                data-index={i}
                className={`feature feature-${i} ${
                  visible.includes(i) ? 'is-visible' : ''
                }`}
                onFocusCapture={() => revealFeature(i)}
              >
                <div className="feature-photo">

                  <img
                    src={image(imageName)}
                    alt={item.label}
                    width={imageWidth}
                    height={imageHeight}
                    loading="lazy"
                  />

                </div>

                <div className="feature-copy">

                  <p className="eyebrow">
                    {item.label}
                  </p>

                  <h3>{item.title}</h3>

                  <p>{item.desc}</p>

                  <Button href={link}>
                    {item.button}
                    <span className="feature-arrow" aria-hidden="true">
                      ↗
                    </span>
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