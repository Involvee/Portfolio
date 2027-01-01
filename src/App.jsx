import { useEffect, useRef } from 'react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { findByHash } from '@/data/projects'
import { useHash } from '@/hooks/useHash'
import PointerEffects from '@/motion/PointerEffects'
import { scrollTo } from '@/motion/scrollTo'
import SmoothScroll from '@/motion/SmoothScroll'
import CasePage from '@/sections/CasePage'
import Home from '@/sections/Home'

const HOME_TITLE = 'Talgat, frontend developer'

/** Same-page links scroll through Lenis. Also handles a second click on the current hash. */
function onAnchorClick(event) {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return
  const link = event.target.closest('a[href^="#"]')
  const target = link && document.getElementById(link.hash.slice(1))
  if (!target) return
  event.preventDefault()
  window.history.pushState(null, '', link.hash)
  scrollTo(target.id === 'top' ? 0 : target)
}

export default function App() {
  const hash = useHash()
  const project = findByHash(hash)
  const lastCaseId = useRef(null)
  const projectId = project?.id

  useEffect(() => {
    document.title = project ? `${project.title}, work by Talgat` : HOME_TITLE
  }, [project])

  useEffect(() => {
    if (projectId) {
      lastCaseId.current = projectId
      scrollTo(0, { immediate: true })
      document.getElementById('case-title')?.focus({ preventScroll: true })
      return
    }
    // Leaving a case for the work list puts the reader back at that project.
    const cameFrom = lastCaseId.current
    lastCaseId.current = null
    if (!cameFrom) return
    const returning = hash === '' || hash === '#work'
    const target = document.getElementById(returning ? `project-${cameFrom}` : hash.slice(1))
    scrollTo(target, { immediate: true, offset: returning ? -190 : 0 })
  }, [projectId, hash])

  return (
    <div onClick={onAnchorClick}>
      <a className="skip-link" href="#main" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main').focus()
      }}>
        Skip to content
      </a>
      <SmoothScroll />
      <PointerEffects />
      <Header key={project ? 'case' : 'home'} isHome={!project} />
      <main id="main" tabIndex={-1}>
        {project ? <CasePage key={project.id} project={project} /> : <Home />}
      </main>
      <Footer />
    </div>
  )
}
