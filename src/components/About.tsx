import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { RollingText } from './ui'
import { profile, githubSnapshot } from '../data/profile'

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
      gsap.fromTo(
        '.imgcontainer img',
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: '.imgcontainer', start: 'top bottom', end: 'bottom top', scrub: 1 },
        },
      )
    }, root)
    return () => ctx.revert()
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
        <div className="btn-con">
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
            <RollingText text="check out my resume" />
          </a>
        </div>
        <p className="about-stats">
          github · {gh.repos} public repos · {gh.followers} followers — leetcode · 212 solved — hackerrank · 3
          certifications
        </p>
      </div>

      <div className="imgcontainer">
        <img src="profile.jpg" alt="Rohan Shinde" />
        <h2>Rohan Shinde</h2>
      </div>
    </section>
  )
}
