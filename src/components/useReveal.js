import { useLayoutEffect } from 'react'

/**
 * Adds a subtle entrance animation to every element marked with
 * `data-reveal`. Content stays fully visible when JavaScript,
 * IntersectionObserver or motion are unavailable / disabled.
 */
export default function useReveal() {
  // Layout effect: the reveal class is applied before first paint (no flicker)
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined

    const root = document.documentElement
    const elements = document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )

    elements.forEach((element) => observer.observe(element))
    root.classList.add('reveal-ready')

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])
}
