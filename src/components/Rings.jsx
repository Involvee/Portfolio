import { useEffect, useRef } from 'react'
import { gsap, MEDIA } from '@/motion/gsap'
import './Rings.css'

/**
 * 3D rings of the first screen. Three.js is loaded after the first paint. Without WebGL
 * the place stays empty and the rest of the page works as usual.
 */
export default function Rings() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    let cleanUp = null
    let isCancelled = false

    const start = ({ createRingsScene }) => {
      if (isCancelled) return
      const scene = createRingsScene(canvas, { isSmall: window.innerWidth < 900 })
      const { state } = scene
      const resizer = new ResizeObserver(scene.resize)
      resizer.observe(canvas)

      const media = gsap.matchMedia()
      media.add(MEDIA, ({ conditions: { motion, pointer } }) => {
        gsap.set(canvas, { autoAlpha: 1 })
        if (!motion) {
          Object.assign(state, { time: 0, open: 1, scroll: 0, pointerX: 0, pointerY: 0 })
          scene.render()
          return undefined
        }

        // The rings start as one flat disc and open while the title is appearing.
        gsap.from(canvas, { autoAlpha: 0, duration: 1.2, ease: 'power1.out' })
        gsap.fromTo(state, { open: 0 }, { open: 1, duration: 2.4, ease: 'expo.out' })
        gsap.to(state, {
          scroll: 1,
          ease: 'none',
          scrollTrigger: { trigger: canvas, start: 'top top', end: 'bottom top', scrub: 1 },
        })

        const tick = (_, delta) => {
          state.time += Math.min(delta, 50) / 1000
          scene.render()
        }
        // No frames are drawn while the rings are out of view.
        const visibility = new IntersectionObserver(([entry]) => {
          gsap.ticker.remove(tick)
          if (entry.isIntersecting) gsap.ticker.add(tick)
        })
        visibility.observe(canvas)

        const lookX = gsap.quickTo(state, 'pointerX', { duration: 1.4 })
        const lookY = gsap.quickTo(state, 'pointerY', { duration: 1.4 })
        const onMove = (event) => {
          lookX((event.clientX / window.innerWidth) * 2 - 1)
          lookY((event.clientY / window.innerHeight) * 2 - 1)
        }
        if (pointer) window.addEventListener('pointermove', onMove, { passive: true })

        return () => {
          gsap.ticker.remove(tick)
          visibility.disconnect()
          window.removeEventListener('pointermove', onMove)
        }
      })

      cleanUp = () => {
        media.revert()
        resizer.disconnect()
        scene.dispose()
      }
    }

    import('./ringsScene')
      .then(start)
      .catch((error) => console.warn('3D rings are not available', error))

    return () => {
      isCancelled = true
      cleanUp?.()
    }
  }, [])

  return (
    <div className="rings" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
