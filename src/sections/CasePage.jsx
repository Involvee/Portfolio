import { useRef, useState } from 'react'
import Icon from '@/components/Icon'
import { caseHref, projects } from '@/data/projects'
import { drawLines, revealLines, revealMask, revealUp } from '@/motion/reveals'
import { useMotion } from '@/motion/useMotion'
import './CasePage.css'

function Screenshot({ shot, title }) {
  // Tall pages start folded so that they do not push everything else away.
  const isTall = shot.height > shot.width * 1.2
  const [isOpen, setOpen] = useState(!isTall)

  return (
    <figure className={`shot panel ${isOpen ? '' : 'shot--folded'}`}>
      <figcaption>
        {shot.label}
        {isTall && (
          <button className="button" type="button" aria-expanded={isOpen} onClick={() => setOpen(!isOpen)}>
            {isOpen ? 'Fold the page' : 'Show the whole page'}
          </button>
        )}
      </figcaption>
      <div className="shot__view">
        <img
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt={`${title}: ${shot.label.toLowerCase()} screenshot`}
        />
      </div>
    </figure>
  )
}

export default function CasePage({ project }) {
  const root = useRef(null)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  useMotion(root, ({ q }) => {
    drawLines(q('.rule'))
    revealLines(q('h1'), { onScroll: false, delay: 0.1 })
    revealUp(q('.case__back, .case__summary, .case__actions, .case dl > div'), { trigger: q('.case')[0], delay: 0.25 })
    revealLines(q('h2'))
    revealUp(q('.built li'), { trigger: q('.built')[0] })
    q('.shot__view').forEach((view) => revealMask(view, view.querySelector('img')))
  })

  return (
    <article ref={root}>
      <header className="case">
        <div>
          <a className="case__back" href="#work">Back to all work</a>
          <h1 id="case-title" tabIndex={-1}>{project.title}</h1>
          <p className="case__summary">{project.summary}</p>
          <div className="case__actions">
            {project.live && (
              <a className="button button--main" href={project.live} target="_blank" rel="noreferrer" data-magnetic>Open the site <Icon name="out" /></a>
            )}
            <a
              className="button"
              data-magnetic
              href={project.code}
              target="_blank"
              rel="noreferrer"
            >
              View the code
            </a>
          </div>
        </div>
        <dl>
          <div><dt>Type</dt><dd>{project.kind}</dd></div>
          <div><dt>Made for</dt><dd>{project.origin}</dd></div>
          <div><dt>Stack</dt><dd>{project.stack.join(', ')}</dd></div>
        </dl>
      </header>

      <section className="section">
        <i className="rule" />
        <h2>What I built</h2>
        <ul className="built" data-glow-group>
          {project.built.map((item) => <li key={item}><div className="panel" data-glow>{item}</div></li>)}
        </ul>
      </section>

      <section className="section shots" aria-label="Screenshots">
        {project.pages.map((shot) => <Screenshot key={shot.src} shot={shot} title={project.title} />)}
      </section>

      <a className="next section" href={caseHref(next)} data-cursor="Next">
        <i className="rule" />
        <div>
          <span>Next project</span>
          <strong>{next.title}</strong>
        </div>
        <img src={next.cover} width="800" height="500" loading="lazy" alt="" />
      </a>
    </article>
  )
}
