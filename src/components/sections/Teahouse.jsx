import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { teas, image, number } from '../../data/assets'

export default function Teahouse() {
  const { t } = useTranslation()

  const [active, setActive] = useState(0)

  const refs = useRef([])

  const items = t('tea.items', {
    returnObjects: true
  })

  const item = items[active]

  const handleKeyDown = (e, index) => {
    let next

    if (e.key === 'ArrowRight') {
      next = (index + 1) % items.length
    } else if (e.key === 'ArrowLeft') {
      next = (index - 1 + items.length) % items.length
    } else if (e.key === 'Home') {
      next = 0
    } else if (e.key === 'End') {
      next = items.length - 1
    } else {
      return
    }

    e.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <section
      className="section teahouse"
      id="teahouse"
      data-theme="light"
    >
      <div className="inner">

        <div className="tea-header">
          <p className="eyebrow accent">
            {t('tea.label')}
          </p>

          <p className="eyebrow">
            {t('tea.tagline')}
          </p>
        </div>

        <div className="tea-grid">

          <figure className="tea-photo">

            <div className="tea-viewport">
              {teas.map((name, i) => (
                <img
                  key={name}
                  className={active === i ? 'active' : ''}
                  src={image(`${name}.png`)}
                  alt={active === i ? item.caption : ''}
                  aria-hidden={active !== i}
                  width="990"
                  height="540"
                />
              ))}
            </div>

            <figcaption>
              {item.caption}
            </figcaption>

          </figure>

          <div className="tea-nav">

            <p className="tea-prompt">
              {t('tea.prompt')}
            </p>

            <div
              className="tea-tabs"
              role="tablist"
              aria-label={t('tea.label')}
            >
              {items.map((tab, i) => (
                <button
                  key={tab.tab}
                  type="button"
                  id={`tea-tab-${i}`}
                  ref={el => {
                    refs.current[i] = el
                  }}
                  className={active === i ? 'active' : ''}
                  role="tab"
                  aria-selected={active === i}
                  aria-controls="tea-panel"
                  tabIndex={active === i ? 0 : -1}
                  onKeyDown={e => handleKeyDown(e, i)}
                  onClick={() => setActive(i)}
                >
                  <img
                    src={image(`${teas[i]}-thumb.png`)}
                    alt=""
                    width="168"
                    height="114"
                  />

                  <span>
                    <span>{number(i)}</span>
                    <span>{tab.tab}</span>
                  </span>
                </button>
              ))}
            </div>

          </div>

          <div
            className="tea-details"
            role="tabpanel"
            id="tea-panel"
            aria-labelledby={`tea-tab-${active}`}
            tabIndex={0}
          >
            <span className="section-marker" />

            <p className="eyebrow">
              {item.label}
            </p>

            <h2>{item.title}</h2>

            <h3>{item.subtitle}</h3>

            <p className="tea-desc">
              {item.desc}
            </p>

            <div className="tea-end">
              <span>{number(active)} / 03</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}