import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/** Reference `.circle` cursor: mix-blend-difference dot that grows over titles/links. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.set(el, { xPercent: -50, yPercent: -50, x: -100, y: -100 })
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const hit = t.closest('a, button, .frame, .edu-box, .img-row-container')
      gsap.to(el, { scale: hit ? 4.5 : 1, duration: 0.3, ease: 'power3.out' })
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return <div className="circle" ref={ref} aria-hidden="true" />
}
