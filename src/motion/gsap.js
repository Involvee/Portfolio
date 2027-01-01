import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

// One easing and one rhythm for the whole site keep separate animations related.
gsap.defaults({ ease: 'power3.out', duration: 1 })

export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 900px)',
  pointer: '(hover: hover) and (pointer: fine)',
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
