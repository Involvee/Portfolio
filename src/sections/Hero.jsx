import { useRef } from 'react'
import Icon from '@/components/Icon'
import Rings from '@/components/Rings'
import { gsap } from '@/motion/gsap'
import { revealLines } from '@/motion/reveals'
import { useMotion } from '@/motion/useMotion'
import './Hero.css'

export default function Hero() {
  const root = useRef(null)

  useMotion(root, ({ desktop, q }) => {
    revealLines(q('h1'), { onScroll: false, delay: 0.35 })
    gsap
      .timeline({ delay: 0.25 })
      .from(q('.hero__status'), { autoAlpha: 0, y: 16, duration: 0.8 })
      .from(q('.hero__lead'), { autoAlpha: 0, y: 24 }, 0.65)
      .from(q('.hero__actions > *'), { autoAlpha: 0, y: 24, scale: 0.92, stagger: 0.12, ease: 'back.out(1.6)' }, 0.85)
      .from(q('.hero__motto'), { autoAlpha: 0, x: 24 }, 1.2)
      .from(q('.hero__horizon'), { scaleX: 0, autoAlpha: 0, duration: 2 }, 0.4)

    // On the way out the text leaves faster than the rings, which gives depth.
    const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to(q('.hero__text'), { yPercent: desktop ? -22 : -8, opacity: 0.15, ease: 'none', scrollTrigger })
    if (desktop) gsap.to(q('.rings'), { yPercent: 14, ease: 'none', scrollTrigger })
  })

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__grid" aria-hidden="true" />
      <Rings />
      <div className="hero__horizon" aria-hidden="true" />
      <div className="hero__text">
        <p className="hero__status"><i />Available for opportunities</p>
        <h1>Building Digital <em>Experiences.</em></h1>
        <p className="hero__lead">
          I’m Talgat, a frontend developer. I create modern, fast websites and web applications.
        </p>
        <div className="hero__actions">
          <div>
            <a className="button button--main" href="#work" data-magnetic style={{ '--arrow': '0, 4px' }}>
              Explore Projects <Icon name="down" />
            </a>
          </div>
          <div>
            <a className="button" href="#contact" data-magnetic>Contact Me <Icon name="right" /></a>
          </div>
        </div>
      </div>
      <p className="hero__motto" aria-hidden="true"><Icon name="code" />Code.<br />Create.<br />Improve.</p>
    </section>
  )
}
