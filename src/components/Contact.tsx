import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Github, Linkedin, Code2 } from 'lucide-react'
import { profile } from '../data/profile'

const ROWS = [
  {
    label: 'linkedin',
    href: profile.socials.linkedin,
    Icon: Linkedin,
    preview: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    label: 'github',
    href: profile.socials.github,
    Icon: Github,
    preview: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
  },
  {
    label: 'leetcode',
    href: profile.socials.leetcode,
    Icon: Code2,
    preview: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
  },
]

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const [name, setName] = useState('')
  const [fromEmail, setFromEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cleanups: (() => void)[] = []
    root.querySelectorAll<HTMLElement>('.element.social').forEach((elem) => {
      const img = elem.querySelector<HTMLImageElement>('img.elem-preview')
      const title = elem.querySelector<HTMLElement>('h1')
      if (!img || !title) return
      gsap.set(img, { xPercent: -50, yPercent: -50, rotate: 0 })
      let lastX = 0

      const onMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect()
        const diff = e.clientY - rect.top
        const diffrot = e.clientX - lastX
        lastX = e.clientX
        gsap.to(img, {
          opacity: 1,
          ease: 'power3.out',
          duration: 0.5,
          top: diff,
          left: e.clientX - rect.left,
          rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
        })
        gsap.to(title, { opacity: 0.3, ease: 'power3.out', duration: 0.4, x: 45 })
      }
      const onLeave = () => {
        gsap.to(img, { opacity: 0, ease: 'power3.out', duration: 0.5 })
        gsap.to(title, { opacity: 0.7, ease: 'power3.out', duration: 0.4, x: 0 })
      }
      elem.addEventListener('mousemove', onMove)
      elem.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        elem.removeEventListener('mousemove', onMove)
        elem.removeEventListener('mouseleave', onLeave)
      })
    })
    return () => cleanups.forEach((fn) => fn())
  }, [])

  /** Static site, no backend key: compose a real email (preserved from v2). */
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || 'your website visitor'}`)
    const body = encodeURIComponent(`${msg}\n\n— ${name} (${fromEmail})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    window.setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="page2" id="contact" ref={ref} aria-label="Contact">
      {ROWS.map(({ label, href, Icon, preview }) => (
        <a key={label} className="element social" href={href} target="_blank" rel="noreferrer">
          <img className="elem-preview" src={preview} alt="" loading="lazy" />
          <h1>{label}</h1>
          <Icon className="elem-icon" aria-hidden="true" />
        </a>
      ))}

      <div className="element cont-elem">
        <h1 className="cont">contact Me</h1>
        <form className="contact-form" onSubmit={submit}>
          <label className="sr-only" htmlFor="c-name">Your Name</label>
          <input
            id="c-name"
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label className="sr-only" htmlFor="c-email">Your Email</label>
          <input
            id="c-email"
            type="email"
            placeholder="@email.com"
            value={fromEmail}
            onChange={(e) => setFromEmail(e.target.value)}
            required
          />
          <label className="sr-only" htmlFor="c-msg">Message</label>
          <textarea
            id="c-msg"
            placeholder="Please enter your message here.."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            required
          />
          <button type="submit">{sent ? 'Opening your mail app…' : 'Send'}</button>
          <p className="form-note">
            or write directly to{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </form>
      </div>
    </section>
  )
}
