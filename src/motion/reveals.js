import { gsap, SplitText } from './gsap'

const START = 'top 82%'
const once = (trigger, start = START) => ({ trigger, start, once: true })

/** Heading lines rise from behind a mask. Splits again when fonts load or the width changes. */
export function revealLines(targets, { delay = 0, trigger, onScroll = true } = {}) {
  gsap.utils.toArray(targets).forEach((element) => {
    SplitText.create(element, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: ({ lines }) =>
        gsap.from(lines, {
          yPercent: 115,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.1,
          delay,
          scrollTrigger: onScroll ? once(trigger ?? element) : undefined,
        }),
    })
  })
}

/** Small things fade up one after another. */
export function revealUp(targets, { trigger, delay = 0, y = 28, stagger = 0.09 } = {}) {
  const items = gsap.utils.toArray(targets)
  if (!items.length) return
  gsap.from(items, { y, autoAlpha: 0, stagger, delay, scrollTrigger: once(trigger ?? items[0]) })
}

/** A picture opens from its lower edge while it settles from a slight zoom. */
export function revealMask(frame, image, { trigger = frame, delay = 0 } = {}) {
  gsap
    .timeline({ delay, scrollTrigger: once(trigger) })
    .from(frame, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut' })
    .from(image, { scale: 1.35, duration: 1.8, ease: 'power3.out' }, 0.15)
}

/** Moves an oversized layer inside its frame while the frame crosses the screen. */
export function parallax(target, { trigger, from = -7, to = 7 }) {
  gsap.fromTo(
    target,
    { yPercent: from },
    { yPercent: to, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true } },
  )
}

/** Thin lines draw themselves from left to right. */
export function drawLines(targets) {
  gsap.utils.toArray(targets).forEach((line) => {
    gsap.from(line, { scaleX: 0, transformOrigin: 'left', duration: 1.6, ease: 'power3.inOut', scrollTrigger: once(line, 'top 92%') })
  })
}
