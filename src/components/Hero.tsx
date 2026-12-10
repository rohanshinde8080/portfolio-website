import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { RollingText } from './ui'
import { profile } from '../data/profile'

const Scene3D = lazy(() => import('../three/Scene3D'))

const LOAD_GROUPS = [
  ['1', '2', '3', '4', '5'],
  ['32', '50', '64', '77'],
  ['82', '93', '97', '100'],
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [heroInView, setHeroInView] = useState(true)

  /* Pause/unmount the WebGL canvas when the hero is off-screen (Phase 5). */
  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const io = new IntersectionObserver(([entry]) => setHeroInView(entry.isIntersecting), {
      threshold: 0.05,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

  useEffect(() => {
    const root = ref.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      gsap.set(root.querySelectorAll('.boundElem'), { clearProps: 'transform' })
      return
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.55 })
      tl.from('.loadNo__p span', {
        opacity: 0,
        stagger: { each: 0.12, repeat: 1, yoyo: true },
        duration: 0.18,
      })
      tl.fromTo(
        '.hero-reveal',
        { yPercent: 110 },
        { yPercent: 0, duration: 1.4, ease: 'expo.inOut', stagger: 0.18 },
        'a',
      )
      tl.from(
        '.p1bottom > *, .arrows',
        { y: -20, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.15 },
        '-=0.9',
      )
      tl.from('.topnav', { opacity: 0, duration: 0.6, ease: 'expo.inOut' }, 'a')
    }, root)
    return () => ctx.revert()
  }, [])

  const socials = [
    { label: 'linkedin', href: profile.socials.linkedin },
    { label: 'github', href: profile.socials.github },
    { label: 'leetcode', href: profile.socials.leetcode },
  ]

  return (
    <section id="home" className="page1" ref={ref}>
      {!reduced && heroInView && (
        <div className="hero-canvas" aria-hidden="true">
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </div>
      )}

      {/* reference loader counter row stays at the top of the hero */}
      <div className="loadNo" aria-hidden="true">
        <div className="loadNo__p loadNo__p1">
          {LOAD_GROUPS[0].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div className="loadNo__p loadNo__p2">
          {LOAD_GROUPS[1].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <div className="loadNo__p loadNo__p3">
          {LOAD_GROUPS[2].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
      </div>

      <div className="p1body">
        <div className="heading">
          <div className="bounding">
            <h1 className="hero-reveal">
              <span className="frame title1" data-cursor>
                <span className="frame-inner">
                  <span>full-stack</span>
                  <span aria-hidden="true">software</span>
                </span>
              </span>
            </h1>
          </div>

          <div className="headingp2">
            <div className="bounding">
              <h1 className="hero-reveal">Developer</h1>
            </div>
            <div className="bounding">
              <p className="hero-reveal h4-like hero-sub" style={{ transform: 'none' }}>
                based in shirdi, india
              </p>
            </div>
          </div>
        </div>

        <div className="headingbase">
          <div className="bounding">
            <p className="hero-reveal h4-like">available for internships</p>
          </div>
          <div className="bounding">
            <p className="hero-reveal h4-like">open to remote roles</p>
          </div>
        </div>
      </div>

      <div className="p1bottom">
        <p className="h4-like">currently pursuing mca at Sanjivani University</p>

        <div className="links">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              <RollingText text={s.label} />
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="arrows" aria-hidden="true">
          <ArrowDown />
          <ArrowDown />
        </div>
      </div>
    </section>
  )
}
