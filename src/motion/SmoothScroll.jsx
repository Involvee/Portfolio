import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, MEDIA, ScrollTrigger } from './gsap'
import { setLenis } from './scrollTo'

/** Lenis driven by the GSAP ticker, so that scroll and ScrollTrigger share one frame. */
export default function SmoothScroll() {
  useEffect(() => {
    // A page that changes its height (an unfolded screenshot, a new route) moves every trigger.
    let timer = 0
    const observer = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(() => ScrollTrigger.refresh(), 200)
    })
    observer.observe(document.body)

    const media = gsap.matchMedia()
    // Touch screens keep their native scroll: it is already smooth and costs nothing.
    media.add(`${MEDIA.motion} and ${MEDIA.pointer}`, () => {
      const lenis = new Lenis({ lerp: 0.1 })
      const raf = (time) => lenis.raf(time * 1000)
      setLenis(lenis)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
      return () => {
        gsap.ticker.remove(raf)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.destroy()
        setLenis(null)
      }
    })

    return () => {
      clearTimeout(timer)
      observer.disconnect()
      media.revert()
    }
  }, [])

  return null
}
