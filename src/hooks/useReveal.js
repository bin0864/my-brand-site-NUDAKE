import { useEffect, useRef } from 'react'

export default function useReveal() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

    if (
      !section ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const targets = Array.from(
      section.querySelectorAll('[data-reveal]')
    )

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return

          entry.target.dataset.revealed = 'true'

          observer.unobserve(entry.target)
        })
      },
      {
        threshold: 0.12
      }
    )

    targets.forEach(target => {
      target.dataset.revealReady = 'true'
      observer.observe(target)
    })

    return () => {
      observer.disconnect()

      targets.forEach(target => {
        target.removeAttribute('data-reveal-ready')
        target.removeAttribute('data-revealed')
      })
    }
  }, [])

  const revealOnFocus = e => {
    const target = e.target.closest('[data-reveal]')

    if (target && sectionRef.current?.contains(target)) {
      target.dataset.revealed = 'true'
    }
  }

  return { sectionRef, revealOnFocus }
}
