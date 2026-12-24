import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { films, video, number } from '../../data/assets'
import Button from '../common/Button'

export default function Hero() {
  const { t } = useTranslation()

  const [current, setCurrent] = useState(0)

  const [playing, setPlaying] = useState(
    () => !window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  )

  const [failed, setFailed] = useState({})
  const [progress, setProgress] = useState(0)

  const refs = useRef([])

  const move = n => {
    setProgress(0)

    setCurrent(prev =>
      (prev + n + films.length) % films.length
    )
  }

  useEffect(() => {
    refs.current.forEach((el, i) => {
      if (!el) return

      if (i !== current) {
        el.pause()

        try {
          el.currentTime = 0
        } catch {
          return
        }
      } else if (playing && !failed[i]) {
        el.play().catch(error => {
          console.error('영상 재생 실패:', error)
        })
      } else {
        el.pause()
      }
    })

    if (!playing || !failed[current]) return

    const timer = setTimeout(() => {
      setProgress(0)

      setCurrent(prev =>
        (prev + 1) % films.length
      )
    }, 7000)

    return () => clearTimeout(timer)

  }, [current, playing, failed])

  const handleTimeUpdate = (e, index) => {
    const el = e.currentTarget

    if (
      index === current &&
      Number.isFinite(el.duration) &&
      el.duration > 0
    ) {
      setProgress(
        Math.min(1, el.currentTime / el.duration)
      )
    }
  }

  return (
    <section
      id="home"
      className="hero"
      data-theme="dark"
    >
      {films.map((name, i) => (
        <div
          key={name}
          className={`hero-film ${
            i === current ? 'active' : ''
          }`}
          aria-hidden="true"
        >
          {!failed[i] && (
            <video
              ref={el => {
                refs.current[i] = el
              }}
              src={video(name + '.mp4')}
              muted
              playsInline
              preload="auto"

              onError={e => {
                console.error(
                  '영상 로딩 실패:',
                  video(name + '.mp4'),
                  e.currentTarget.error
                )

                setFailed(prev => ({
                  ...prev,
                  [i]: true
                }))
              }}

              onEnded={() => {
                if (i === current && playing) {
                  move(1)
                }
              }}

              onTimeUpdate={e =>
                handleTimeUpdate(e, i)
              }
            />
          )}
        </div>
      ))}

      <div className="inner hero-inner">

        <p className="hero-eyebrow">
          {t('hero.eyebrow')}
        </p>

        <div className="hero-copy">

          <h1 lang="en">{t('hero.title')}</h1>

          <p>{t('hero.desc')}</p>

          <Button
            href="#projects"
            className="hero-cta"
          >
            {t('hero.button')}
          </Button>

        </div>

        <div className="controls">

          <div className="count">
            <strong>{number(current)}</strong>

            <span>
              / {String(films.length).padStart(2, '0')}
            </span>
          </div>

          <div
            className="bar"
            role="progressbar"
            aria-label={t('common.videoProgress')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
          >
            <span
              key={current}
              className="video-progress"
              style={{
                width: `${progress * 100}%`
              }}
            />
          </div>

          <div className="buttons">

            <button
              type="button"
              onClick={() =>
                setPlaying(prev => !prev)
              }
              aria-label={
                t(playing ? 'common.pause' : 'common.play')
              }
            >
              {playing ? 'Ⅱ' : '▷'}
            </button>

            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={t('common.prev')}
            >
              ‹
            </button>

            <button
              type="button"
              onClick={() => move(1)}
              aria-label={t('common.next')}
            >
              ›
            </button>

          </div>

        </div>

      </div>
    </section>
  )
}
