import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { films, video, number } from '../../data/assets'
import Button from '../common/Button'

export default function Hero() {
  const { t } = useTranslation()
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [failed, setFailed] = useState({})
  const [progress, setProgress] = useState(0)
  const refs = useRef([])
  const move = n => { setProgress(0); setCurrent(p => (p + n + films.length) % films.length) }
  useEffect(() => {
    refs.current.forEach((el,i) => {
      if (!el) return
      if (i !== current) { el.pause(); try { el.currentTime = 0 } catch { /* not loaded */ } }
      else if (playing && !failed[i]) el.play().catch(() => {})
      else el.pause()
    })
    if (!playing || !failed[current]) return
    const timer = setTimeout(() => { setProgress(0); setCurrent(p => (p + 1) % films.length) }, 7000)
    return () => clearTimeout(timer)
  }, [current, playing, failed])
  return <section id="home" className="hero" data-theme="dark">
    {films.map((name,i) => <div key={name} className={'hero-film ' + (i === current ? 'active' : '')} style={{backgroundImage: 'url("' + video(name + '-poster.png') + '")'}} aria-hidden="true">
      {!failed[i] && <video ref={el => { refs.current[i] = el }} src={video(name + '.mp4')} poster={video(name + '-poster.png')} muted playsInline preload="metadata" onError={() => setFailed(p => ({ ...p, [i]: true }))} onEnded={() => { if (i === current && playing) move(1) }} onTimeUpdate={e => { const el = e.currentTarget; if (i === current && el.duration) setProgress(el.currentTime / el.duration) }} />}
    </div>)}
    <div className="inner hero-inner">
      <p className="hero-eyebrow">{t('hero.eyebrow')}</p>
      <div className="hero-copy"><h1>{t('hero.title')}</h1><p>{t('hero.desc')}</p><Button href="#projects" className="hero-cta">{t('hero.button')}</Button></div>
      <div className="controls">
        <div className="count"><strong>{number(current)}</strong><span>/ 03</span></div>
        <div className="bar">{films.map((name,i) => <button key={name} className={i === current ? 'active' : ''} aria-label={t('common.slide',{ num:i+1 })} aria-current={i === current ? 'true' : undefined} onClick={() => { if (i !== current) { setProgress(0); setCurrent(i) } }}><span style={{ width: i === current ? (failed[current] ? '100%' : Math.max(5, progress*100) + '%') : '0%' }} /></button>)}</div>
        <div className="buttons"><button onClick={() => setPlaying(p => !p)} aria-label={t(playing ? 'common.pause' : 'common.play')}>{playing ? 'Ⅱ' : '▷'}</button><button onClick={() => move(-1)} aria-label={t('common.prev')}>‹</button><button onClick={() => move(1)} aria-label={t('common.next')}>›</button></div>
      </div>
    </div>
  </section>
}
