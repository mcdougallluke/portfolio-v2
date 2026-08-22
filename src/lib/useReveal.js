import { useEffect } from 'react'

/**
 * Adds `is-visible` to every `.reveal` element once it scrolls into view,
 * then stops observing it. One observer for the whole page.
 */
export function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')

    // No IntersectionObserver, or the user prefers reduced motion:
    // show everything immediately rather than leaving it invisible.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    )

    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [])
}
