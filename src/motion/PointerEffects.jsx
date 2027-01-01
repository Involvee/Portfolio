import { useRef } from 'react'
import { gsap, MEDIA, useGSAP } from './gsap'
import './PointerEffects.css'

const clamp = gsap.utils.clamp(-1, 1)

/**
 * Everything that follows the mouse, in one listener for the whole page.
 * Components only mark elements:
 *   data-magnetic      pulls the element to the pointer
 *   data-tilt="6"      tilts a card, the value is the angle in degrees
 *   data-glow          gets --mx and --my, its CSS draws the light
 *   data-cursor="View" shows a word inside the cursor
 */
export default function PointerEffects() {
  const root = useRef(null)

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(`${MEDIA.motion} and ${MEDIA.pointer}`, () => {
      const cursor = root.current
      const [dot, ring] = cursor.children
      const label = ring.firstElementChild
      const html = document.documentElement
      const move = {
        dotX: gsap.quickSetter(dot, 'x', 'px'),
        dotY: gsap.quickSetter(dot, 'y', 'px'),
        ringX: gsap.quickTo(ring, 'x', { duration: 0.45 }),
        ringY: gsap.quickTo(ring, 'y', { duration: 0.45 }),
      }
      const pulled = { magnetic: null, tilt: null }
      const touched = new Set()

      const release = (kind) => {
        const element = pulled[kind]
        if (!element) return
        pulled[kind] = null
        gsap.to(element, kind === 'magnetic'
          ? { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' }
          : { rotationX: 0, rotationY: 0, duration: 0.9, overwrite: 'auto' })
      }

      const onMove = (event) => {
        if (event.pointerType === 'touch') return
        const { clientX: x, clientY: y, target } = event
        if (!html.classList.contains('has-cursor')) {
          html.classList.add('has-cursor')
          gsap.set(ring, { x, y })
        }
        move.dotX(x)
        move.dotY(y)
        move.ringX(x)
        move.ringY(y)

        const element = target instanceof Element ? target : null
        const find = (selector) => element?.closest(selector) ?? null

        const magnetic = find('[data-magnetic]')
        if (magnetic !== pulled.magnetic) release('magnetic')
        if (magnetic) {
          pulled.magnetic = magnetic
          touched.add(magnetic)
          const box = magnetic.getBoundingClientRect()
          const shiftX = gsap.getProperty(magnetic, 'x')
          const shiftY = gsap.getProperty(magnetic, 'y')
          gsap.to(magnetic, {
            x: (x - (box.left - shiftX + box.width / 2)) * 0.28,
            y: (y - (box.top - shiftY + box.height / 2)) * 0.28,
            duration: 0.5,
            overwrite: 'auto',
          })
        }

        const tilt = find('[data-tilt]')
        if (tilt !== pulled.tilt) release('tilt')
        if (tilt) {
          pulled.tilt = tilt
          touched.add(tilt)
          const box = tilt.getBoundingClientRect()
          const angle = Number(tilt.dataset.tilt) || 5
          gsap.to(tilt, {
            rotationY: clamp(((x - box.left) / box.width) * 2 - 1) * angle,
            rotationX: clamp(((y - box.top) / box.height) * 2 - 1) * -angle,
            transformPerspective: 1100,
            duration: 0.6,
            overwrite: 'auto',
          })
        }

        // Neighbours are lit too, so the light crosses the gaps between cards.
        const group = find('[data-glow-group]')
        const lit = group ? group.querySelectorAll('[data-glow]') : [find('[data-glow]')]
        const boxes = [...lit].filter(Boolean).map((item) => [item, item.getBoundingClientRect()])
        for (const [item, box] of boxes) {
          item.style.setProperty('--mx', `${x - box.left}px`)
          item.style.setProperty('--my', `${y - box.top}px`)
        }

        const labelled = find('[data-cursor]')
        cursor.classList.toggle('cursor--label', Boolean(labelled))
        cursor.classList.toggle('cursor--active', !labelled && Boolean(find('a, button')))
        cursor.classList.toggle('cursor--text', Boolean(find('input, textarea')))
        if (labelled) label.textContent = labelled.dataset.cursor
      }

      const onLeave = () => {
        html.classList.remove('has-cursor')
        release('magnetic')
        release('tilt')
      }
      const onDown = () => gsap.fromTo(ring, { scale: 0.75 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' })

      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onDown)
      html.addEventListener('pointerleave', onLeave)

      return () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerdown', onDown)
        html.removeEventListener('pointerleave', onLeave)
        html.classList.remove('has-cursor')
        touched.forEach((element) => {
          gsap.killTweensOf(element, 'x,y,rotationX,rotationY')
          gsap.set(element, { clearProps: 'transform' })
        })
      }
    })

    return () => media.revert()
  })

  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <i className="cursor__dot" />
      <div className="cursor__ring"><span /></div>
    </div>
  )
}
