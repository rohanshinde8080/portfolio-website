import { useCallback, useEffect, useState } from 'react'
import { RollingText } from './ui'
import { profile } from '../data/profile'

type Lenish = { scrollTo: (t: string, o?: object) => void; stop: () => void; start: () => void }

function scrollToId(id: string) {
  const lenis = (window as unknown as { __lenis?: Lenish }).__lenis
  if (lenis) lenis.scrollTo(`#${id}`, { duration: 1.4 })
  else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const MENU_LINKS = [
  { label: 'About me', target: 'about' },
  { label: 'skills', target: 'skills' },
  { label: 'projects', target: 'projects' },
  { label: 'Education', target: 'education' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const go = useCallback((id: string) => {
    setOpen(false)
    window.setTimeout(() => scrollToId(id), 450)
  }, [])

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenish }).__lenis
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* fixed top nav — reference: logo left, menu+ right */}
      <nav className="topnav" aria-label="Primary">
        <button type="button" className="logo-btn" onClick={() => go('home')} aria-label="Rohan Shinde — go to home">
          <RollingText text="Rohan Shinde" />
        </button>
        <button type="button" className="logo-btn" onClick={() => setOpen(true)} aria-expanded={open} aria-label="Open menu">
          <RollingText text="menu+" />
        </button>
      </nav>

      {/* blackscreen sweep + full-screen blurred menu */}
      <div className={`blackscreen${open ? ' open' : ''}`} aria-hidden="true" />
      <div className={`menu${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="menunav">
          <button type="button" className="logo-btn" onClick={() => go('home')} tabIndex={open ? 0 : -1}>
            <RollingText text="Rohan Shinde" />
          </button>
          <button type="button" className="close logo-btn" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <RollingText text="close" />
          </button>
        </div>

        <div className="left-menu title1">
          {MENU_LINKS.map((l) => (
            <button
              key={l.target}
              type="button"
              className="menu-item frame"
              onClick={() => go(l.target)}
              tabIndex={open ? 0 : -1}
            >
              <span className="frame-inner">
                <span>{l.label}</span>
                <span aria-hidden="true">{l.label}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="right-menu">
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            <h1>resume</h1>
          </a>
          <button type="button" onClick={() => go('contact')} tabIndex={open ? 0 : -1}>
            <h1>contact</h1>
          </button>
        </div>
      </div>
    </>
  )
}
