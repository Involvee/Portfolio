import { techIcons } from '@/data/techIcons'
import './TechIcon.css'

/** Logo that is first drawn as an outline and then filled. GSAP moves --draw and --fill. */
export default function TechIcon({ name }) {
  const { path, color } = techIcons[name]
  return (
    <svg className="tech-icon" viewBox="-1 -1 26 26" style={{ color }} aria-hidden="true">
      <path className="tech-icon__fill" d={path} />
      <path className="tech-icon__line" d={path} pathLength="1" />
    </svg>
  )
}
