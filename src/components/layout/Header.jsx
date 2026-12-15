import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import Language from '../common/Language'
import Button from '../common/Button'
import { ids, number } from '../../data/assets'

export default function Header() {
  const { t } = useTranslation()

  const [light, setLight] = useState(false)

  const dialog = useRef(null)
  const trigger = useRef(null)

  const menus = t('header.menus', {
    returnObjects: true
  })

  useEffect(() => {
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
    }

    update()

    window.addEventListener('scroll', update, {
      passive: true
    })

    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const open = () => {
    dialog.current.showModal()
    document.body.classList.add('menu-open')
  }

  const close = () => {
    dialog.current.close()
    document.body.classList.remove('menu-open')
  }

  const handleClose = () => {
    document.body.classList.remove('menu-open')

    trigger.current?.focus({
      preventScroll: true
    })
  }

  const handleLogoClick = (e) => {
    if (e.target.closest('a')) {
      close()
    }
  }

  return (
    <>
      <header className={`header ${light ? 'light' : 'dark'}`}>
        <div className="inner header-inner">

          <Logo light={!light} />

          <nav className="desktop-nav">
            <ul className="gnb">
              {ids.map((id, i) => (
                <li key={id}>
                  <a href={`#${id}`}>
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
        className="menu-dialog"
        aria-label={t('common.open')}
        onClose={handleClose}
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

          <nav className="menu-list">
            <ul>
              {ids.map((id, i) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={close}
                  >
                    <span className="menu-index">
                      {number(i)}
                    </span>

                    <span>{menus[i]}</span>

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
              onClick={close}
            >
              {t('campaign.projects')} ↗
            </Button>

            <Button
              href="#teahouse"
              onClick={close}
            >
              {t('campaign.tea')} ↗
            </Button>

          </div>

          <div className="menu-footer">
            <Language />
            <small>© NUDAKE</small>
          </div>

        </div>
      </dialog>
    </>
  )
}