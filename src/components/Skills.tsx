import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MARQUEE_ROWS: { reverse?: boolean; parts: { text: string; outline?: boolean }[] }[] = [
  { parts: [{ text: 'python' }, { text: 'rag systems', outline: true }, { text: 'fastapi' }] },
  { reverse: true, parts: [{ text: 'react' }, { text: 'typescript', outline: true }, { text: 'three.js' }] },
  { parts: [{ text: 'faiss', outline: true }, { text: 'postgresql' }, { text: 'mysql' }] },
  { reverse: true, parts: [{ text: 'github', outline: true }, { text: 'leetcode' }, { text: 'gsap' }] },
]

const TECH_PILLS = ['python', 'rag', 'fastapi', 'react', 'typescript', 'mysql', 'postgresql', 'faiss', 'tailwind', 'git', 'node.js', 'gsap']
const TOOL_PILLS = ['git', 'vs code', 'github', 'vercel', 'render', 'neon', 'postman', 'docker', 'hackerrank', 'leetcode']

function Pills({ items, offset }: { items: string[]; offset: number }) {
  return (
    <div className="skill-container">
      <div className="skill-row">
        {items.slice(0, 3).map((s, i) => (
          <span key={s} className={`sk sk${offset + i + 1}`}>{s}</span>
        ))}
      </div>
      <div className="skill-row">
        {items.slice(3, 7).map((s, i) => (
          <span key={s} className={`sk sk${offset + i + 4}`}>{s}</span>
        ))}
      </div>
      <div className="skill-row">
        {items.slice(7).map((s, i) => (
          <span key={s} className={`sk sk${offset + i + 8}`}>{s}</span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(root.querySelectorAll('.sk'), { opacity: 1, filter: 'blur(0px)' })
      return
    }
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 901px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.page5', start: 'top top', end: '+=140%', scrub: 1, pin: true },
        })
        tl.to('.page5 .top', { yPercent: -100, ease: 'none' }, 'a')
          .to('.page5 .bottum', { yPercent: 100, ease: 'none' }, 'a')
          .fromTo(
            '.title-p5 h2',
            { opacity: 0, y: 120 },
            { opacity: 1, y: 0, ease: 'none' },
            'a-=0.3',
          )
          .to('.title-p5 h2', { opacity: 0, ease: 'none' }, '+=0.2')
      })
      gsap.to('.center .sk', {
        opacity: 1,
        filter: 'blur(0px)',
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.center', start: 'top 70%', end: 'top 25%', scrub: 1 },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      {/* reference .page5 — pinned split reveal */}
      <section className="page5" id="skills" aria-label="Skills">
        <div className="top" aria-hidden="true">
          <h1 id="top-h1">SKILLS</h1>
        </div>
        <div className="title-p5">
          <h2>technical skills</h2>
        </div>
        <div className="bottum" aria-hidden="true">
          <h1 id="bottum-h1">SKILLS</h1>
        </div>
      </section>

      {/* reference .page5-skill — outlined marquee rows (desktop) */}
      <section className="page5-skill" aria-hidden="true">
        {MARQUEE_ROWS.map((row, i) => (
          <div className="marque" key={i}>
            {[0, 1].map((copy) => (
              <div className={`marque-track${row.reverse ? ' reverse' : ''}`} key={copy} aria-hidden={copy === 1}>
                <h1>
                  {row.parts.map((p, j) => (
                    <span key={j}>
                      {j > 0 ? ' - ' : ''}
                      {p.outline ? <span style={{ color: '#fff' }}>{p.text}</span> : p.text}
                      {j === row.parts.length - 1 ? ' -' : ''}
                    </span>
                  ))}
                </h1>
              </div>
            ))}
          </div>
        ))}
      </section>

      {/* reference .center — skill pills (mobile slot in the reference) */}
      <div className="center">
        <div className="switch-skill-body">
          <h2>technical skill -</h2>
          <Pills items={TECH_PILLS} offset={0} />
          <h2>tools and platforms -</h2>
          <Pills items={TOOL_PILLS} offset={20} />
        </div>
      </div>
    </div>
  )
}
