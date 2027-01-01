import { useRef } from 'react'
import Icon from '@/components/Icon'
import { profile } from '@/data/profile'
import { caseHref, projects } from '@/data/projects'
import { gsap } from '@/motion/gsap'
import { drawLines, revealLines, revealUp } from '@/motion/reveals'
import { useMotion } from '@/motion/useMotion'
import './Work.css'

const featured = projects.filter((project) => project.featured)
const others = projects.filter((project) => !project.featured)

/** The title link covers the whole card; the two small links lie above it. */
function ProjectCard({ project, className = '', isLarge = false }) {
  return (
    <li className={`project-slot ${className}`} id={`project-${project.id}`}>
      <article className="project panel" data-glow data-tilt={isLarge ? 4 : 6}>
        <div className="project__image">
          <div className="project__zoom">
            <img src={project.cover} width="800" height="500" loading="lazy" alt="" />
          </div>
        </div>
        <div className="project__text">
          <h3><a href={caseHref(project)} data-cursor="View">{project.title}</a></h3>
          <p>{isLarge ? project.summary : `${project.kind}. ${project.origin}`}</p>
          {isLarge && <ul className="tags">{project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul>}
          {isLarge && (
            <div className="project__links">
              {project.live && <a className="link" href={project.live} target="_blank" rel="noreferrer">Live Demo <Icon name="out" /></a>}
              <a className="link" href={project.code} target="_blank" rel="noreferrer">Source Code <Icon name="out" /></a>
            </div>
          )}
        </div>
      </article>
    </li>
  )
}

export default function Work() {
  const root = useRef(null)

  useMotion(root, ({ q }) => {
    drawLines(q('.rule'))
    revealLines(q('h2'))
    revealUp(q('.split__head > :not(h2)'))

    q('.work, .more').forEach((list) => {
      gsap.from(list.children, {
        y: 80,
        autoAlpha: 0,
        duration: 1.2,
        stagger: 0.14,
        scrollTrigger: { trigger: list, start: 'top 84%', once: true },
      })
    })
    // Covers settle from a zoom while they travel up the screen.
    q('.project__zoom').forEach((image) => {
      gsap.fromTo(image, { scale: 1.22 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: image, start: 'top bottom', end: 'center 40%', scrub: 0.6 },
      })
    })
  })

  return (
    <section className="section split" id="work" ref={root}>
      <i className="rule" />
      <div className="split__head">
        <p className="eyebrow">Featured projects</p>
        <h2>My Latest Work.</h2>
        <p>A selection of projects that show my skills and approach.</p>
        <div className="work__all">
          <a className="button" href={profile.github.href} target="_blank" rel="noreferrer" data-magnetic>
            All on GitHub <Icon name="right" />
          </a>
        </div>
      </div>
      <ul className="work" data-glow-group>
        {featured.map((project, index) => (
          <ProjectCard key={project.id} project={project} className={index ? 'project-slot--row' : 'project-slot--large'} isLarge />
        ))}
      </ul>
      <ul className="more" data-glow-group>
        {others.map((project) => <ProjectCard key={project.id} project={project} />)}
      </ul>
    </section>
  )
}
