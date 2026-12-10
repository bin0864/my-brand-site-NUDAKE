import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'
import { number } from '../../data/assets'

export default function About() {
  const { t } = useTranslation()

  const aboutRef = useRef(null)

  const [isVisible, setIsVisible] = useState(false)

  const values = t('about.values', {
    returnObjects: true
  })

  const titleLines = t('about.title').split('\n')

  useEffect(() => {
    const section = aboutRef.current

    if (!section) return

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(section)
        }
      },
      {
        threshold: 0.15
      }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={aboutRef}
      className={`section about ${
        isVisible ? 'is-visible' : ''
      }`}
      id="about"
      data-theme="light"
      onFocusCapture={() => setIsVisible(true)}
    >
      <div className="inner">

        <p className="eyebrow">
          {t('about.label')}
        </p>

        <span className="section-marker" />

        <div className="about-grid">

          <div className="about-heading">

            <h2 className="about-title">
              {titleLines.map((line, i) => (
                <span
                  className="about-title-mask"
                  key={i}
                >
                  <span
                    className="about-title-line"
                    style={{
                      '--line-index': i
                    }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h2>

            <Button
              href="#dessert"
              variant="solid"
              className="about-cta"
            >
              {t('about.button')} ↗
            </Button>

          </div>

          <div className="about-story">

            <h3>
              {t('about.subtitle')}
            </h3>

            <p>
              {t('about.desc')}
            </p>

          </div>

        </div>

        <div className="values">

          {values.map((item, i) => (
            <div
              className="value"
              key={item.name}
            >

              <span>{number(i)}</span>

              <div>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}