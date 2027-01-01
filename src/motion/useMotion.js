import { gsap, MEDIA, useGSAP } from './gsap'

/**
 * Runs `setup` only when the visitor allows motion. useGSAP reverts every tween, ScrollTrigger
 * and SplitText made inside it when the component unmounts; matchMedia does the same when
 * a media query stops matching (the window is resized, reduced motion is switched on).
 *
 * setup({ desktop, pointer, q }) - q is a selector limited to the scope element.
 */
export function useMotion(scope, setup) {
  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add(MEDIA, ({ conditions }) => {
        if (!conditions.motion) return undefined
        return setup({ ...conditions, q: gsap.utils.selector(scope) })
      })
      return () => media.revert()
    },
    { scope },
  )
}
