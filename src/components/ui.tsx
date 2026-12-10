/**
 * Shared primitives matching the reference portfolio:
 * - RollingText: the `.frameFor` two-line roll-on-hover used for nav/footer links.
 *   (Reference splits text into per-letter spans via JS BreakSpan(); here the
 *   same visual is achieved with a stacked duplicate, no DOM mutation.)
 */
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

/** @deprecated v2 helpers kept so legacy sections (Experience/Achievements/
 *  GithubActivity, currently unused by the reference UI) still compile. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ tag, title, sub }: { tag: string; title: string; sub: string }) {
  return (
    <div>
      <p>{tag}</p>
      <h2>{title}</h2>
      <h4>{sub}</h4>
    </div>
  )
}

export function RollingText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`roll ${className}`}>
      <span className="roll-inner" aria-hidden="true">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  )
}
