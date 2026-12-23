import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const languages = [
  {
    code: 'ko',
    label: 'KOR',
    name: '한국어',
    prompt: '언어 선택'
  },
  {
    code: 'en',
    label: 'ENG',
    name: 'English',
    prompt: 'Select language'
  },
  {
    code: 'ja',
    label: 'JPN',
    name: '日本語',
    prompt: '言語を選択'
  }
]

export default function Language({ direction = 'down' }) {
  const { i18n } = useTranslation()

  const [open, setOpen] = useState(false)

  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef([])

  const dropdownId = useId()

  const currentCode = (
    i18n.resolvedLanguage ||
    i18n.language ||
    'ko'
  ).split('-')[0]

  const currentIndex = Math.max(
    0,
    languages.findIndex(language => language.code === currentCode)
  )

  const current = languages[currentIndex]

  useEffect(() => {
    if (!open) return

    const handleOutside = e => {
      if (!rootRef.current?.contains(e.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleOutside)

    optionRefs.current[currentIndex]?.focus({
      preventScroll: true
    })

    return () => {
      document.removeEventListener('pointerdown', handleOutside)
    }
  }, [open, currentIndex])

  const closeDropdown = () => {
    setOpen(false)

    triggerRef.current?.focus({
      preventScroll: true
    })
  }

  const handleLanguageChange = code => {
    i18n.changeLanguage(code)

    closeDropdown()
  }

  const handleBlur = e => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setOpen(false)
    }
  }

  const handleKeyDown = e => {
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      e.stopPropagation()

      closeDropdown()
      return
    }

    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        setOpen(true)
      }

      return
    }

    const focusedIndex = optionRefs.current.findIndex(
      option => option === document.activeElement
    )

    const index = focusedIndex === -1
      ? currentIndex
      : focusedIndex

    let next

    if (e.key === 'ArrowDown') {
      next = (index + 1) % languages.length
    } else if (e.key === 'ArrowUp') {
      next = (index - 1 + languages.length) % languages.length
    } else if (e.key === 'Home') {
      next = 0
    } else if (e.key === 'End') {
      next = languages.length - 1
    } else {
      return
    }

    e.preventDefault()

    optionRefs.current[next]?.focus({
      preventScroll: true
    })
  }

  return (
    <div
      ref={rootRef}
      className={`lang lang-${direction} ${open ? 'is-open' : ''}`}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className="lang-trigger"
        aria-label={`${current.prompt}: ${current.name}`}
        aria-expanded={open}
        aria-controls={dropdownId}
        onClick={() => setOpen(prev => !prev)}
      >
        <span
          className="lang-globe"
          aria-hidden="true"
        />

        <span>{current.label}</span>

        <span
          className="lang-chevron"
          aria-hidden="true"
        />
      </button>

      <div
        id={dropdownId}
        className="lang-dropdown"
        role="group"
        aria-label={current.prompt}
        aria-hidden={!open}
        inert={!open}
      >
        {languages.map((language, i) => (
          <button
            key={language.code}
            ref={element => {
              optionRefs.current[i] = element
            }}
            type="button"
            lang={language.code}
            className={`lang-option ${
              currentIndex === i ? 'is-selected' : ''
            }`}
            aria-pressed={currentIndex === i}
            tabIndex={open ? 0 : -1}
            onClick={() => handleLanguageChange(language.code)}
          >
            <span>{language.name}</span>

            {currentIndex === i && (
              <span
                className="lang-check"
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
