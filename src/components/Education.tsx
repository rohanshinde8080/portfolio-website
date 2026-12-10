import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownToLine } from 'lucide-react'
import { education } from '../data/profile'

gsap.registerPlugin(ScrollTrigger)

/** Reference .page6 boxes: HSC / BCA / MCA in absolute slots.
 *  Rohan's SSC is folded into the About copy (recorded in profile.ts). */
const BOXES = [
  { id: 'hsc', entry: education[2], score: 'percentage-38%' },
  { id: 'bca', entry: education[1], score: 'cgpa-8.38' },
  { id: 'mca', entry: education[0], score: 'pursuing' },
]

export default function Education() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 901px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.page6', start: 'top top', end: '+=120%', scrub: 1, pin: true },
        })
        tl.fromTo('.page6 > h1', { xPercent: 0 }, { xPercent: -42, ease: 'none' }, 'a')
          .from('.edu-box', { opacity: 0, stagger: 0.15, ease: 'none' }, 'a')
      })
      mm.add('(max-width: 900px)', () => {
        gsap.fromTo(
          '.page6 > h1',
          { xPercent: 4 },
          {
            xPercent: -34,
            ease: 'none',
            scrollTrigger: { trigger: '.page6', start: 'top bottom', end: 'bottom top', scrub: 1 },
          },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="page6" id="education" ref={ref} aria-label="Education">
      <h1>Education</h1>
      {BOXES.map((b) => (
        <article
          key={b.id}
          id={b.id}
          className="edu-box"
          tabIndex={0}
          aria-label={`${b.entry.title}, ${b.entry.org}, ${b.entry.period}, ${b.score}`}
        >
          <span className="edu-title">{b.entry.title}</span>
          <span>({b.entry.period})</span>
          <div className="box-body">
            <span>{b.score}</span>
            <ArrowDownToLine size={18} aria-hidden="true" />
          </div>
          <span className="clg-name edu-title">{b.entry.org}</span>
        </article>
      ))}
    </section>
  )
}
