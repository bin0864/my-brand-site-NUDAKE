import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import { image, projects, number } from '../../data/assets'
import useReveal from '../../hooks/useReveal'

export default function Projects() {
  const { t } = useTranslation()
  const { sectionRef, revealOnFocus } = useReveal()

  const [active, setActive] = useState(0)
  const [flipped, setFlipped] = useState({})

  const items = t('projects.items', {
    returnObjects: true
  })

  const handleFlip = (index) => {
    setFlipped(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const handleToggle = (index) => {
    setActive(prev => prev === index ? -1 : index)
  }

  return (
    <section
      ref={sectionRef}
      className="section projects"
      id="projects"
      data-theme="light"
      onFocusCapture={revealOnFocus}
    >
      <div className="inner">

        <SectionTitle
          className="archive-heading"
          label={t('projects.label')}
          title={t('projects.title')}
        >
          <a
            className="text-link"
            href="https://www.nudake.com/kr/ko/project"
          >
            {t('projects.button')} ↗
          </a>
        </SectionTitle>

        <div
          className="project-grid"
          data-reveal
        >
          {items.map((item, i) => (
            <article
              key={item.name}
              className="project-card"
              style={{
                '--reveal-index': i
              }}
            >
              <button
                type="button"
                className={`project-photo ${flipped[i] ? 'flipped' : ''}`}
                aria-label={item.name}
                aria-pressed={!!flipped[i]}
                onClick={() => handleFlip(i)}
              >
                <img
                  src={image(projects[i] + '-default.png')}
                  alt={item.name}
                  width="384"
                  height="360"
                  loading="lazy"
                />

                <img
                  className="alternate"
                  src={image(projects[i] + '-hover.png')}
                  alt=""
                  width="384"
                  height="360"
                  loading="lazy"
                />
              </button>

              <h3>
                {number(i)} / {item.name}
              </h3>

              <p className="project-meta">
                {item.year} / {item.category}
              </p>

              <p>{item.desc}</p>
            </article>
          ))}
        </div>

        <div
          className="project-accordion"
          data-reveal
        >
          {items.map((item, i) => (
            <article
              key={item.name}
              className="accordion-row"
              style={{
                '--reveal-index': i
              }}
            >
              <button
                type="button"
                className="accordion-trigger"
                aria-expanded={active === i}
                aria-controls={`project-panel-${i}`}
                onClick={() => handleToggle(i)}
              >
                <span>
                  <small>
                    FIG. {number(i)} / {item.year}
                  </small>

                  <strong>{item.name}</strong>
                </span>

                <span aria-hidden="true">
                  {active === i ? '−' : '+'}
                </span>
              </button>

              <div
                id={`project-panel-${i}`}
                className={`accordion-panel ${
                  active === i ? 'is-open' : ''
                }`}
                role="region"
                aria-label={item.name}
                aria-hidden={active !== i}
                inert={active !== i}
              >
                <div className="accordion-clip">

                  <div className="accordion-body">
                    <img
                      src={image(projects[i] + '-default.png')}
                      alt={item.name}
                      width="384"
                      height="360"
                      loading="lazy"
                    />

                    <p className="project-meta">
                      <span>{item.category}</span>
                      <span>{item.year}</span>
                    </p>

                    <p>{item.desc}</p>
                  </div>

                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="archive-end">
          {t('projects.closing')}
        </p>

      </div>
    </section>
  )
}
