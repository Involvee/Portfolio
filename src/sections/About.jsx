import { useRef } from 'react'
import desk from '@/assets/art/desk.webp'
import Icon from '@/components/Icon'
import { projects } from '@/data/projects'
import { gsap } from '@/motion/gsap'
import { parallax, revealLines, revealMask, revealUp } from '@/motion/reveals'
import { useMotion } from '@/motion/useMotion'
import './About.css'

export default function About() {
  const root = useRef(null)

  useMotion(root, ({ q }) => {
    const [frame] = q('.about__frame')
    revealMask(frame, q('.about__frame img'), { trigger: root.current })
    parallax(q('.about__layer'), { trigger: frame })
    revealLines(q('h2'))
    revealUp(q('.about__text > p'), { trigger: q('.about__text')[0] })
    revealUp(q('.about__facts li'), { trigger: q('.about__facts')[0], stagger: 0.14 })

    // Numbers count up once.
    const numbers = q('[data-count]')
    numbers.forEach((element) => {
      const end = Number(element.dataset.count)
      const counter = { value: 0 }
      gsap.to(counter, {
        value: end,
        duration: 1.6,
        snap: 'value',
        onUpdate: () => { element.textContent = counter.value },
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      })
    })
    // GSAP does not own the text, so an interrupted count has to be put right by hand.
    return () => numbers.forEach((element) => { element.textContent = element.dataset.count })
  })

  return (
    <section className="about section" id="about" ref={root}>
      <div className="about__frame">
        <div className="about__layer">
          <img src={desk} width="1120" height="700" alt="Desk with a monitor that shows the code of this site" />
        </div>
      </div>
      <div className="about__text">
        <p className="eyebrow">About me</p>
        <h2>Turning Ideas into <em>Real Products.</em></h2>
        <p>
          I came to development through practice and training at IT Step Computer Academy. I love building
          practical tools, streamlining processes and creating interfaces that are easy to use.
        </p>
      </div>
      <ul className="about__facts panel" data-glow>
        <li><Icon name="box" /><div><strong><span data-count="3">3</span>+</strong>Years of experience</div></li>
        <li><Icon name="folder" /><div><strong><span data-count={projects.length}>{projects.length}</span></strong>Projects on this site</div></li>
        <li><Icon name="code" /><div><strong>Frontend</strong>Development</div></li>
      </ul>
    </section>
  )
}
