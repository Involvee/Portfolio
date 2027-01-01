import { useEffect, useRef, useState } from 'react'
import Icon from '@/components/Icon'
import { profile } from '@/data/profile'
import { gsap, ScrollTrigger } from '@/motion/gsap'
import { useMotion } from '@/motion/useMotion'
import './Header.css'

const links = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Projects' },
  { id: 'journey', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ isHome }) {
  const root = useRef(null)
  const [current, setCurrent] = useState('top')
  const [isOpen, setOpen] = useState(false)

  // Marks the section that is near the top of the screen.
  useEffect(() => {
    if (!isHome) return undefined
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-25% 0px -70%' },
    )
    links.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [isHome])

  useMotion(root, ({ q }) => {
    gsap.from(q('.header__logo, .header__links li, .header__contact'), { autoAlpha: 0, yPercent: -60, stagger: 0.05, delay: 0.2 })
    // The bar leaves on the way down and comes back on the way up.
    const bar = q('.header__bar')
    ScrollTrigger.create({
      start: 120,
      end: 'max',
      onUpdate: ({ direction }) => gsap.to(bar, { yPercent: direction === 1 ? -110 : 0, duration: 0.5, overwrite: 'auto' }),
      onLeaveBack: () => gsap.to(bar, { yPercent: 0, duration: 0.5, overwrite: 'auto' }),
    })
  })

  return (
    <header className={`header ${isOpen ? 'header--open' : ''}`} ref={root}>
      <div className="header__bar">
        <a className="header__logo" href="#top" onClick={() => setOpen(false)}>
          <b aria-hidden="true">/T</b>{profile.name}
        </a>
        <button className="header__toggle" type="button" aria-expanded={isOpen} aria-controls="menu" onClick={() => setOpen(!isOpen)}>
          {isOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="menu" aria-label="Main">
          <ul className="header__links">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={isHome && current === id ? 'true' : undefined} onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__contact">
          <a className="button" href={profile.telegram.href} target="_blank" rel="noreferrer" data-magnetic>
            Let’s Talk <Icon name="right" />
          </a>
        </div>
      </div>
    </header>
  )
}
