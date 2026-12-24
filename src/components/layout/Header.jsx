import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import Language from '../common/Language'
import Button from '../common/Button'
import { ids, number } from '../../data/assets'

export default function Header() {
  const { t } = useTranslation()

  const [light, setLight] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  const dialog = useRef(null)
  const trigger = useRef(null)
  const closeTimer = useRef(null)
  const closingRef = useRef(false)
  const pendingHash = useRef(null)

  const menus = t('header.menus', {
    returnObjects: true
  })

  useEffect(() => {
    let frame = null

    const update = () => {
      const height =
        document.querySelector('.header')?.offsetHeight || 88

      const sections = Array.from(
        document.querySelectorAll('main > section')
      )

      const section = sections.find(el => {
        const rect = el.getBoundingClientRect()

        return (
          rect.top <= height + 2 &&
          rect.bottom > height + 2
        )
      })

      setLight(section?.dataset.theme === 'light')
      setActiveId(section?.id || '')
    }

    const handleScroll = () => {
      if (frame !== null) return

      frame = requestAnimationFrame(() => {
        update()
        frame = null
      })
    }

    update()

    window.addEventListener('scroll', handleScroll, {
      passive: true
    })

    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)

      if (frame !== null) {
        cancelAnimationFrame(frame)
      }
    }
  }, [])

  useEffect(() => {
    return () => {
      clearTimeout(closeTimer.current)
      document.body.classList.remove('menu-open')
    }
  }, [])

  const open = () => {
    if (!dialog.current || dialog.current.open) return

    closingRef.current = false
    pendingHash.current = null

    setIsClosing(false)
    setMenuOpen(true)

    dialog.current.showModal()

    document.body.classList.add('menu-open')
  }

  const close = () => {
    if (!dialog.current?.open || closingRef.current) return

    closingRef.current = true

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      dialog.current.close()
      return
    }

    setIsClosing(true)

    closeTimer.current = setTimeout(() => {
      dialog.current?.close()
    }, 440)
  }

  const handleClose = () => {
    clearTimeout(closeTimer.current)

    document.body.classList.remove('menu-open')

    closingRef.current = false

    setMenuOpen(false)
    setIsClosing(false)

    trigger.current?.focus({
      preventScroll: true
    })

    const hash = pendingHash.current

    pendingHash.current = null

    if (hash) {
      if (window.location.hash === hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView()
      } else {
        window.location.hash = hash
      }
    }
  }

  const handleCancel = e => {
    e.preventDefault()
    close()
  }

  const handleMenuLink = (e, hash) => {
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return
    }

    e.preventDefault()

    if (closingRef.current) return

    pendingHash.current = hash

    close()
  }

  const handleLogoClick = e => {
    if (e.target.closest('a')) {
      handleMenuLink(e, '#home')
    }
  }

  return (
    <>
      <header className={`header ${light ? 'light' : 'dark'}`}>
        <div className="inner header-inner">

          <Logo light={!light} />

          <nav className="desktop-nav" aria-label={t('header.navigation')}>

            <ul className="gnb">

              {ids.map((id, i) => (
                <li key={id}>

                  <a
                    href={`#${id}`}
                    className={activeId === id ? 'active' : ''}
                    aria-current={
                      activeId === id ? 'location' : undefined
                    }
                  >
                    {menus[i]}
                  </a>

                </li>
              ))}

            </ul>

          </nav>

          <div className="header-actions">

            <Language />

            <button
              ref={trigger}
              type="button"
              className="hamburger"
              aria-label={t('common.open')}
              aria-haspopup="dialog"
              aria-controls="menu-dialog"
              aria-expanded={menuOpen}
              onClick={open}
            >
              <span />
              <span />
              <span />
            </button>

          </div>

        </div>
      </header>

      <dialog
        ref={dialog}
        id="menu-dialog"
        className={`menu-dialog ${isClosing ? 'is-closing' : ''}`}
        aria-label={t('common.open')}
        onClose={handleClose}
        onCancel={handleCancel}
      >
        <div className="inner menu-inner">

          <div
            className="menu-header"
            onClick={handleLogoClick}
          >
            <Logo />

            <button
              type="button"
              className="close-menu"
              aria-label={t('common.close')}
              onClick={close}
            >
              <span />
              <span />
            </button>

          </div>

          <nav className="menu-list" aria-label={t('header.navigation')}>

            <ul>
              {ids.map((id, i) => (
                <li
                  key={id}
                  style={{
                    '--menu-index': i
                  }}
                >
                  <a
                    href={`#${id}`}
                    aria-current={
                      activeId === id ? 'location' : undefined
                    }
                    onClick={e => handleMenuLink(e, `#${id}`)}
                  >
                    <span className="menu-index">
                      {number(i)}
                    </span>

                    <span className="menu-label">
                      {menus[i]}
                    </span>

                    <span
                      className="menu-arrow"
                      aria-hidden="true"
                    >
                      ↗
                    </span>

                  </a>
                </li>
              ))}
            </ul>

          </nav>

          <div className="menu-quick">

            <Button
              href="#projects"
              variant="white"
              onClick={e => handleMenuLink(e, '#projects')}
            >
              {t('campaign.projects')} ↗
            </Button>

            <Button
              href="#teahouse"
              onClick={e => handleMenuLink(e, '#teahouse')}
            >
              {t('campaign.tea')} ↗
            </Button>

          </div>

          <div className="menu-footer">

            <Language direction="right" />

            <small>{t('footer.copy')}</small>

          </div>

        </div>
      </dialog>
    </>
  )
}

