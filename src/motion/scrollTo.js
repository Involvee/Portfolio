let lenis = null

export const setLenis = (instance) => {
  lenis = instance
}

/** Scrolls to an element or a position, through Lenis when it is running. */
export function scrollTo(target, { immediate = false, offset = 0 } = {}) {
  if (target == null) return
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(target, { immediate, offset, force: true, duration: 1.4 })
    return
  }
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY
  const isCalm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: top + offset, behavior: immediate || isCalm ? 'instant' : 'smooth' })
}
