import Icon from '@/components/Icon'
import { profile } from '@/data/profile'
import { scrollTo } from '@/motion/scrollTo'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__name">{profile.name}</span>
      <span>{profile.role}</span>
      <a className="link" href={profile.github.href} target="_blank" rel="noreferrer">GitHub</a>
      <a className="link" href={profile.telegram.href} target="_blank" rel="noreferrer">Telegram</a>
      <span className="footer__copy">© {new Date().getFullYear()} {profile.name}</span>
      <button className="footer__up" type="button" aria-label="Back to top" data-magnetic onClick={() => scrollTo(0)}>
        <Icon name="up" />
      </button>
    </footer>
  )
}
