import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import { desserts, image, number } from '../../data/assets'
import useReveal from '../../hooks/useReveal'

export default function Dessert() {
  const { t } = useTranslation()
  const { sectionRef, revealOnFocus } = useReveal()

  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)

  const items = t('dessert.items', {
    returnObjects: true
  })

  const move = (n) => {
    setDirection(n)

    setActive(prev =>
      (prev + n + items.length) % items.length
    )
  }

  const handleMouseEnter = (index) => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setActive(index)
    }
  }

  return (
    <section
      ref={sectionRef}
      className="section gray dessert"
      id="dessert"
      data-theme="light"
      onFocusCapture={revealOnFocus}
    >
      <div className="inner">

        <SectionTitle
          label={t('dessert.label')}
          title={t('dessert.title')}
          desc={t('dessert.desc')}
        >
          <a
            className="text-link"
            href="https://www.nudake.com/kr/ko"
          >
            {t('dessert.button')} ↗
          </a>
        </SectionTitle>

        <div
          className="dessert-gallery"
          data-reveal
        >
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              className={`dessert-card ${active === i ? 'active' : ''}`}
              style={{
                '--reveal-index': i
              }}
              aria-pressed={active === i}
              onMouseEnter={() => handleMouseEnter(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="dessert-number">
                {number(i)}
              </span>

              <span className="dessert-photo">
                <img
                  src={image(desserts[i] + '.png')}
                  alt={item.name}
                  width="436"
                  height="490"
                />
              </span>

              <span className="dessert-info">
                <strong>{item.name}</strong>
                <span>{item.desc}</span>
              </span>
            </button>
          ))}
        </div>

        <div
          className="dessert-mobile"
          data-reveal
          style={{
            '--slide-offset': direction > 0 ? '18px' : '-18px'
          }}
        >

          <span className="dessert-number">
            {number(active)}
          </span>

          <div className="dessert-mobile-photo">
            <img
              key={active}
              className="dessert-mobile-image"
              src={image(desserts[active] + '.png')}
              alt={items[active].name}
              width="436"
              height="490"
            />

            <button
              type="button"
              className="prev"
              onClick={() => move(-1)}
              aria-label={t('common.prev')}
            >
              ‹
            </button>

            <button
              type="button"
              className="next"
              onClick={() => move(1)}
              aria-label={t('common.next')}
            >
              ›
            </button>
          </div>

          <div
            className="dessert-info"
            aria-live="polite"
            aria-atomic="true"
          >
            <div
              key={active}
              className="dessert-mobile-copy"
            >
              <strong>{items[active].name}</strong>
              <span>{items[active].desc}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
