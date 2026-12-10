import { ArrowUpRight, Trophy } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { achievements } from '../data/profile'

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionHead
          tag="06 · Achievements"
          title="Proof, Not Promises"
          sub="Verified from LeetCode, HackerRank, LinkedIn and GitHub — click through to the source profiles."
        />
        <div className="ach-grid">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.08}>
              <article className="ach-card">
                <span className="ach-platform">
                  <Trophy size={13} style={{ verticalAlign: '-2px', marginRight: '0.4rem' }} />
                  {a.platform}
                </span>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
                <a href={a.link} target="_blank" rel="noreferrer">
                  {a.cta} <ArrowUpRight size={15} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
