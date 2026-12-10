import { ArrowUpRight } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { experience } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead
          tag="04 · Experience"
          title="Internships, Hackathons & Programs"
          sub="The professional track record behind the projects — internships, national hackathon builds and industry skilling programs."
        />
        <div className="timeline">
          {experience.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06} className="tl-item">
              <span className="tl-dot" aria-hidden />
              <div className="tl-card">
                <div className="tl-head">
                  <h3>{e.title}</h3>
                  <span className="tl-period">{e.period}</span>
                </div>
                <div className="tl-org">{e.org}{e.location ? ` · ${e.location}` : ''}</div>
                <ul>
                  {e.points.map((pt) => (
                    <li key={pt.slice(0, 32)}>{pt}</li>
                  ))}
                </ul>
                {e.link && (
                  <a className="tl-link" href={e.link} target="_blank" rel="noreferrer">
                    View it live / on GitHub <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
