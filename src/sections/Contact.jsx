import { useRef, useState } from 'react'
import planet from '@/assets/art/planet.webp'
import Icon from '@/components/Icon'
import { profile } from '@/data/profile'
import { gsap } from '@/motion/gsap'
import { drawLines, revealLines, revealUp } from '@/motion/reveals'
import { useMotion } from '@/motion/useMotion'
import './Contact.css'

const fields = [
  { name: 'name', label: 'Your Name', autoComplete: 'name' },
  { name: 'contact', label: 'Your Email or Telegram', autoComplete: 'email' },
]

/** The site has no server: the form opens a Telegram chat with the message already typed. */
const telegramLink = (data) => {
  const text = `Hi! I’m ${data.get('name')} (${data.get('contact')}).\n\n${data.get('message')}`
  return `${profile.telegram.href}?text=${encodeURIComponent(text)}`
}

export default function Contact() {
  const root = useRef(null)
  const [link, setLink] = useState('')

  useMotion(root, ({ desktop, q }) => {
    drawLines(q('.rule'))
    revealLines(q('h2'))
    revealUp(q('.contact__text > :not(h2)'))
    revealUp(q('.form > *'), { trigger: q('.form')[0], stagger: 0.1 })
    gsap.fromTo(q('.contact__planet'), { yPercent: desktop ? 26 : 12, rotation: -10 }, {
      yPercent: desktop ? -8 : -4,
      rotation: 6,
      ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
    })
  })

  const onSubmit = (event) => {
    event.preventDefault()
    const url = telegramLink(new FormData(event.currentTarget))
    setLink(url)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <section className="contact section" id="contact" ref={root}>
      <i className="rule" />
      <img className="contact__planet" src={planet} width="1100" height="1100" loading="lazy" alt="" />
      <div className="contact__text">
        <h2>Have a project in mind?</h2>
        <p>Let’s build something great together.</p>
        <ul>
          <li><a className="link" href={profile.telegram.href} target="_blank" rel="noreferrer">Telegram {profile.telegram.label}</a></li>
          <li><a className="link" href={profile.github.href} target="_blank" rel="noreferrer">{profile.github.label}</a></li>
        </ul>
      </div>
      <form className="form panel" data-glow onSubmit={onSubmit}>
        {fields.map(({ label, ...field }) => (
          <div className="field" key={field.name}>
            <input id={`contact-${field.name}`} {...field} placeholder=" " required />
            <label htmlFor={`contact-${field.name}`}>{label}</label>
          </div>
        ))}
        <div className="field">
          <textarea id="contact-message" name="message" rows="4" maxLength="1500" placeholder=" " required />
          <label htmlFor="contact-message">Your Message</label>
        </div>
        <div>
          <button className="button button--main" type="submit">Continue in Telegram <Icon name="right" /></button>
        </div>
        <p className="form__status" role="status">
          {link && <>Your message is ready. <a href={link} target="_blank" rel="noreferrer">Open Telegram</a> and press send.</>}
        </p>
      </form>
    </section>
  )
}
