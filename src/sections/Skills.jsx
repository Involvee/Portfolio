import { useRef } from 'react'
import TechIcon from '@/components/TechIcon'
import { skills } from '@/data/profile'
import { gsap, ScrollTrigger } from '@/motion/gsap'
import { drawLines, revealLines, revealUp } from '@/motion/reveals'
import { useMotion } from '@/motion/useMotion'
import './Skills.css'

const drawIcon = (icon) =>
  gsap
    .timeline()
    .fromTo(icon, { '--draw': 0, '--fill': 0 }, { '--draw': 1, duration: 1.1, ease: 'power2.inOut' })
    .to(icon, { '--fill': 1, duration: 0.5, ease: 'power1.out' }, 0.75)

export default function Skills() {
  const root = useRef(null)

  useMotion(root, ({ pointer, q }) => {
    const cards = q('.skills li')
    drawLines(q('.rule'))
    revealLines(q('h2'))
    revealUp(q('.split__head p'))
    revealUp(cards, { trigger: q('.skills')[0], y: 44 })

    const drawings = cards.map((card) => ({
      card,
      drawing: drawIcon(card.querySelector('.tech-icon')).pause(0),
    }))
    ScrollTrigger.create({
      trigger: q('.skills')[0],
      start: 'top 82%',
      once: true,
      onEnter: () => drawings.forEach(({ drawing }, index) => drawing.delay(0.3 + index * 0.12).restart(true)),
    })
    if (!pointer) return undefined

    // The logo draws itself again when the pointer comes to its card.
    const listeners = drawings.map(({ card, drawing }) => {
      const replay = () => !drawing.isActive() && drawing.restart()
      card.addEventListener('pointerenter', replay)
      return () => card.removeEventListener('pointerenter', replay)
    })
    return () => listeners.forEach((remove) => remove())
  })

  return (
    <section className="section split" id="skills" ref={root}>
      <i className="rule" />
      <div className="split__head">
        <p className="eyebrow">My skills</p>
        <h2>Technologies I Work With.</h2>
        <p>A modern stack for building scalable solutions.</p>
      </div>
      <ul className="skills" data-glow-group>
        {skills.map((skill) => (
          <li key={skill.icon}>
            <div className="skill panel" data-glow data-tilt="8">
              <TechIcon name={skill.icon} />
              <h3>{skill.title}</h3>
              <p>{skill.stack}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
