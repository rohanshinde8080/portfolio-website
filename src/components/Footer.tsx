import { useEffect, useState } from 'react'
import { RollingText } from './ui'
import { profile } from '../data/profile'

export default function Footer() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  const links = [
    { label: 'instagram', href: profile.socials.instagram },
    { label: 'linkedin', href: profile.socials.linkedin },
    { label: 'github', href: profile.socials.github },
    { label: 'leetcode', href: profile.socials.leetcode },
  ]

  return (
    <footer>
      <div className="left-footer">
        <span className="h4-like">{new Date().getFullYear()} &copy;</span>
        <span className="h4-like" id="currentTime">{time}</span>
      </div>
      <div className="right-footer">
        {links.map((l) => (
          <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            <RollingText text={l.label} />
          </a>
        ))}
      </div>
    </footer>
  )
}
