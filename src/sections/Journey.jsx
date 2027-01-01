import { useRef } from 'react'
import mountains from '@/assets/art/mountains.webp'
import { journey } from '@/data/profile'
import { gsap } from '@/motion/gsap'
import { drawLines, parallax, revealLines, revealMask, revealUp } from '@/motion/reveals'
import { useMotion } from '@/motion/useMotion'
import './Journey.css'

export default function Journey() {
  const root = useRef(null)

  useMotion(root, ({ q }) => {
    const [list] = q('.journey__list')
    const [frame] = q('.journey__photo')
    drawLines(q('.rule'))
    revealLines(q('h2'))
    revealUp(q('.split__head p'))
    revealUp(q('.journey__list li > *'), { trigger: list, stagger: 0.07 })
    gsap.from(q('.journey__line'), {
      scaleY: 0,
      transformOrigin: 'top',
      ease: 'none',
      scrollTrigger: { trigger: list, start: 'top 75%', end: 'bottom 55%', scrub: 0.5 },
    })
    revealMask(frame, q('.journey__photo img'))
    parallax(q('.journey__layer'), { trigger: frame })
  })

  return (
    <section className="section split" id="journey" ref={root}>
      <i className="rule" />
      <div className="split__head">
        <p className="eyebrow">My journey</p>
        <h2>Development Milestones.</h2>
        <p>Key stages of my way in software development.</p>
      </div>
      <div className="journey">
        <div className="journey__list">
          <i className="journey__line" />
          <ol>
            {journey.map((step) => (
              <li key={step.title}>
                <span>{step.years}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="journey__photo">
          <div className="journey__layer"><img src={mountains} width="900" height="562" loading="lazy" alt="" /></div>
          <p>Always learning, always improving.</p>
        </div>
      </div>
    </section>
  )
}
