import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Github, ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../data/profile'

gsap.registerPlugin(ScrollTrigger)

/* Real screenshots of the live apps (Phase 7); last two minis have no live demo, thematic stock. */
const FEATURED_IMAGES = [
  'images/projects/finance-ai-rag.jpg',
  'images/projects/ayunova.jpg',
  'images/projects/hr-policy.jpg',
]
const MINI_IMAGES = [
  'images/projects/shivrajya.jpg',
  'images/projects/digit-recognition.jpg',
  'images/projects/smart-calc.jpg',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1887&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop',
]

interface MiniProject {
  name: string
  tech: string[]
  dest: string
  live?: string
  repo: string
}

const MINI_PROJECTS: MiniProject[] = [
  {
    name: projects[3].title,
    tech: projects[3].tech.slice(0, 3),
    dest: projects[3].description,
    live: projects[3].live,
    repo: projects[3].repo,
  },
  {
    name: projects[4].title,
    tech: projects[4].tech.slice(0, 3),
    dest: 'CNN web app that recognises handwritten digits 0–9 — draw in the browser or upload a photo.',
    live: projects[4].live,
    repo: projects[4].repo,
  },
  {
    name: projects[5].title,
    tech: projects[5].tech.slice(0, 3),
    dest: projects[5].description,
    live: projects[5].live,
    repo: projects[5].repo,
  },
  {
    name: 'Cognifyz Internship Suite',
    tech: ['Node.js', 'Express', 'REST APIs'],
    dest: '8 hands-on full-stack tasks — CRUD servers, auth system and API integration, shipped with Git workflow.',
    repo: 'https://github.com/rohanshinde8080/cognifyz-internship-tasks',
  },
  {
    name: 'Bookstore / E-Commerce',
    tech: ['HTML', 'CSS', 'JavaScript'],
    dest: 'Interactive bookstore web app — book listing, product management and a responsive admin-friendly UI.',
    repo: 'https://github.com/rohanshinde8080/web-development-projects',
  },
]

function MiniCard({ project, img }: { project: MiniProject; img: string }) {
  return (
    <article className="img-row-container">
      <img src={img} alt="" loading="lazy" />
      <div className="black-screen">
        <h2>
          technologies
          <br />
          {project.tech.map((t) => (
            <span key={t}>{t} </span>
          ))}
        </h2>
        <h1 className="project-name">{project.name}</h1>
        <span className="pro-dest">{project.dest}</span>
        {project.live ? (
          <a className="open-project" href={project.live} target="_blank" rel="noreferrer">
            open project <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ) : null}
        <a className="view-repo" href={project.repo} target="_blank" rel="noreferrer">
          view repository <Github size={18} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const featured: Project[] = [projects[0], projects[1], projects[2]]

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 901px)', () => {
        gsap.set('.pages', { xPercent: -50, yPercent: -50 })
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.page4', start: 'top top', end: '+=180%', scrub: 1, pin: true },
        })
        tl.to('.textContainer', { top: '5%', ease: 'none' }, 'a')
          .to('#page1', { top: '42%', width: '90%', height: '85vh', borderRadius: '50px', ease: 'none' }, 'a')
          .to('#page2', { top: '115%', ease: 'none' }, 'a')
          .to('#page1', { width: '76%', height: '85vh', ease: 'none' }, 'b')
          .to('#page2', { top: '46%', width: '90%', borderRadius: '50px', ease: 'none' }, 'b')
          .to('#page3', { top: '135%', ease: 'none' }, 'b')
          .to('#page2', { width: '84%', height: '86vh', ease: 'none' }, 'c')
          .to('#page3', { top: '52%', width: '90%', borderRadius: '50px', ease: 'none' }, 'c')
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      {/* reference .page4 — pinned stacked featured projects */}
      <section className="page4" id="projects" aria-label="Featured projects">
        <div className="textContainer">
          <h1>Projects</h1>
          <p>rag systems and creative modern websites</p>
        </div>
        {featured.map((p, i) => (
          <a
            key={p.id}
            className="pages"
            id={`page${i + 1}`}
            href={p.live ?? p.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.title} — open project`}
          >
            <span className="pages-body">
              <img src={FEATURED_IMAGES[i]} alt="" loading={i === 0 ? undefined : 'lazy'} />
              <span className="pro-bottom">
                <h1 className="project-name">{p.title.split('—')[0].trim()}</h1>
                <span className="open-project">open project</span>
              </span>
            </span>
          </a>
        ))}
      </section>

      {/* reference .mini-project-page — light section, hover overlay cards */}
      <section className="mini-project-page" aria-label="More projects">
        <div className="image-container">
          <div className="img-row">
            <div className="mini-pro-title">
              <h1>more projects</h1>
            </div>
            <MiniCard project={MINI_PROJECTS[0]} img={MINI_IMAGES[0]} />
          </div>
          <div className="img-row">
            <MiniCard project={MINI_PROJECTS[1]} img={MINI_IMAGES[1]} />
            <MiniCard project={MINI_PROJECTS[2]} img={MINI_IMAGES[2]} />
          </div>
          <div className="img-row">
            <MiniCard project={MINI_PROJECTS[3]} img={MINI_IMAGES[3]} />
            <MiniCard project={MINI_PROJECTS[4]} img={MINI_IMAGES[4]} />
          </div>
        </div>
      </section>
    </div>
  )
}
