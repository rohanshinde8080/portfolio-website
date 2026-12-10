import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, X } from 'lucide-react'
import { RollingText } from './ui'
import { profile, githubSnapshot, education } from '../data/profile'

gsap.registerPlugin(ScrollTrigger)

const LINES = [
  "I'm a Creative full-stack developer specializing in crafting",
  'user-friendly AI systems with smooth, engaging experiences.',
  'Skilled in Python, FastAPI, React, gsap',
  'and modern frameworks like tailwind css.',
  'I bring designs to life with an eye for detail,',
  'seamless user experiences, and dynamic, interactive elements.',
  '',
  "Let's create something amazing together.",
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  /* Live GitHub stats with snapshot fallback (Phase 7 — preserved from v2 GithubActivity). */
  const [gh, setGh] = useState({ repos: githubSnapshot.publicRepos, followers: githubSnapshot.followers })
  const [copied, setCopied] = useState(false)
  const [lightbox, setLightbox] = useState(false)

  const copyEmail = async () => {
    const done = () => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    }
    try {
      await navigator.clipboard.writeText(profile.email)
      done()
      return
    } catch {
      /* fall through to legacy copy method */
    }
    const ta = document.createElement('textarea')
    ta.value = profile.email
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try {
      if (document.execCommand('copy')) done()
    } catch {
      /* clipboard unavailable — email remains visible in the contact section */
    }
    ta.remove()
  }

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  useEffect(() => {
    let cancelled = false
    fetch('https://api.github.com/users/rohanshinde8080', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d) setGh({ repos: d.public_repos, followers: d.followers })
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(root.querySelectorAll('.about-char'), { opacity: 1 })
      return
    }
    const ctx = gsap.context(() => {
      gsap.to('.aboutText .about-char', {
        opacity: 1,
        stagger: 0.06,
        ease: 'none',
        scrollTrigger: {
          trigger: '.aboutText',
          start: 'top 85%',
          end: 'top 30%',
          scrub: 1,
        },
      })
      /* Photo: parallax inner layer + clip reveal entrance */
      gsap.fromTo(
        '.photo-parallax',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: '.imgcontainer', start: 'top bottom', end: 'bottom top', scrub: 1 },
        },
      )
      gsap.fromTo(
        '.photo-frame',
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.4,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: '.imgcontainer', start: 'top 82%', once: true },
        },
      )
      /* Animated stat counters */
      gsap.utils.toArray<HTMLElement>('.stat-num').forEach((el) => {
        const target = Number(el.dataset.target || 0)
        const suffix = el.dataset.suffix || ''
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.v)}${suffix}`
          },
        })
      })
    }, root)

    /* Photo 3D tilt + glare (fine pointers only) */
    const frame = root.querySelector<HTMLElement>('.photo-frame')
    const glare = root.querySelector<HTMLElement>('.photo-glare')
    let onMove: ((e: MouseEvent) => void) | null = null
    let onLeave: (() => void) | null = null
    if (frame && !window.matchMedia('(pointer: coarse)').matches) {
      onMove = (e: MouseEvent) => {
        const r = frame.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5
        const py = (e.clientY - r.top) / r.height - 0.5
        gsap.to(frame, { rotationY: px * 10, rotationX: -py * 10, transformPerspective: 900, duration: 0.5, ease: 'power2.out' })
        if (glare) {
          glare.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
          glare.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
          gsap.to(glare, { opacity: 1, duration: 0.3 })
        }
      }
      onLeave = () => {
        gsap.to(frame, { rotationX: 0, rotationY: 0, duration: 0.7, ease: 'elastic.out(1, 0.5)' })
        if (glare) gsap.to(glare, { opacity: 0, duration: 0.4 })
      }
      frame.addEventListener('mousemove', onMove)
      frame.addEventListener('mouseleave', onLeave)
    }
    return () => {
      ctx.revert()
      if (frame && onMove) frame.removeEventListener('mousemove', onMove)
      if (frame && onLeave) frame.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section id="about" className="page3" ref={ref}>
      <div className="about">
        <p>#aboutme</p>
        <div className="aboutText">
          {LINES.map((line, i) =>
            line === '' ? (
              <br key={i} />
            ) : (
              <p key={i} className="about-line">
                <span className="sr-only">{line}</span>
                <span aria-hidden="true">
                  {line.split('').map((ch, j) => (
                    <span key={j} className="about-char">
                      {ch}
                    </span>
                  ))}
                </span>
              </p>
            ),
          )}
        </div>
        <div className="about-btns">
          <div className="btn-con">
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
              <RollingText text="check out my resume" />
            </a>
          </div>
          <button type="button" className="btn-con btn-con-alt" onClick={copyEmail}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <RollingText text={copied ? 'email copied' : 'copy my email'} />
          </button>
        </div>

        <div className="about-stats-grid" aria-label="Profile statistics">
          {profile.stats.map((s) => {
            const target = parseInt(s.value, 10)
            const suffix = s.value.replace(/[0-9]/g, '')
            return (
              <div key={s.label}>
                <div className="stat-num" data-target={target} data-suffix={suffix}>
                  {s.value}
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            )
          })}
        </div>
        <p className="about-stats">
          github live · {gh.repos} public repos · {gh.followers} followers
        </p>

        <dl className="about-info">
          <div className="about-info-row">
            <dt>based in</dt>
            <dd>{profile.location}</dd>
          </div>
          <div className="about-info-row">
            <dt>degree</dt>
            <dd>
              {education[0].title} — {education[0].org} ({education[0].period})
            </dd>
          </div>
          <div className="about-info-row">
            <dt>bca</dt>
            <dd>
              {education[1].org} · CGPA 8.38 ({education[1].period})
            </dd>
          </div>
          <div className="about-info-row">
            <dt>focus</dt>
            <dd>RAG &amp; GraphRAG systems · FastAPI backends · React experiences</dd>
          </div>
          <div className="about-info-row">
            <dt>experience</dt>
            <dd>SIH 2026 — AYUNOVA · Cognifyz Full-Stack Intern · TCS iON Career Edge</dd>
          </div>
          <div className="about-info-row">
            <dt>quote</dt>
            <dd className="about-quote">&ldquo;{profile.quote}&rdquo;</dd>
          </div>
        </dl>
      </div>

      <div className="imgcontainer">
        <button
          type="button"
          className="photo-frame"
          onClick={() => setLightbox(true)}
          aria-label="Enlarge portrait of Rohan Shinde"
        >
          <span className="photo-parallax">
            <img src="profile.jpg" alt="Rohan Shinde — portrait in a suit" />
          </span>
          <span className="photo-glare" aria-hidden="true" />
          <span className="photo-badge" aria-hidden="true">
            MCA · {education[0].org.split(',')[0]}
          </span>
        </button>
        <h2>Rohan Shinde</h2>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Portrait of Rohan Shinde, enlarged"
          >
            <motion.img
              src="profile.jpg"
              alt="Rohan Shinde — portrait in a suit"
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            />
            <p className="lightbox-cap">Rohan Shinde · MCA, {education[0].org}</p>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(false)}
              aria-label="Close portrait"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
