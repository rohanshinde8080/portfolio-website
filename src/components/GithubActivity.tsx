import { useEffect, useState } from 'react'
import { Github, Star, ArrowUpRight } from 'lucide-react'
import { Reveal, SectionHead } from './ui'
import { githubSnapshot, profile } from '../data/profile'

interface Repo {
  name: string
  language: string | null
  stars: number
  updated: string
  url: string
}
interface GhState {
  live: boolean
  followers: number
  following: number
  publicRepos: number
  avatar?: string
  repos: Repo[]
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', CSS: '#563d7c',
  HTML: '#e34c26', Java: '#b07219', 'C++': '#f34b7d', PHP: '#4F5D95',
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })

export default function GithubActivity() {
  const [gh, setGh] = useState<GhState>({
    live: false,
    followers: githubSnapshot.followers,
    following: githubSnapshot.following,
    publicRepos: githubSnapshot.publicRepos,
    repos: githubSnapshot.repos,
  })

  useEffect(() => {
    let cancelled = false
    const headers = { Accept: 'application/vnd.github+json' }
    Promise.all([
      fetch('https://api.github.com/users/rohanshinde8080', { headers }),
      fetch('https://api.github.com/users/rohanshinde8080/repos?per_page=100&sort=updated', { headers }),
    ])
      .then(async ([u, r]) => {
        if (!u.ok || !r.ok) throw new Error('GitHub API unavailable')
        const user = await u.json()
        const repos = await r.json()
        if (cancelled || !Array.isArray(repos)) return
        setGh({
          live: true,
          followers: user.followers,
          following: user.following,
          publicRepos: user.public_repos,
          avatar: user.avatar_url,
          repos: repos.slice(0, 8).map((x: any) => ({
            name: x.name,
            language: x.language,
            stars: x.stargazers_count,
            updated: x.updated_at,
            url: x.html_url,
          })),
        })
      })
      .catch(() => {
        /* keep the verified snapshot — never invent contribution numbers */
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="github" className="section">
      <div className="container">
        <SectionHead
          tag="07 · GitHub Activity"
          title="Building in Public"
          sub="Live straight from the GitHub API — latest repositories, languages and community stats. If the API is rate-limited, a verified snapshot is shown instead."
        />
        <Reveal>
          <div className="gh-panel">
            <div className="gh-head">
              <div className="gh-user">
                <img
                  src={gh.avatar ?? 'https://avatars.githubusercontent.com/u/216925563?v=4'}
                  alt="Rohan Shinde GitHub avatar"
                  width={64}
                  height={64}
                  loading="lazy"
                />
                <div>
                  <b>@rohanshinde8080</b>
                  <span>Shirdi · joined Jun 2025</span>
                </div>
              </div>
              <span className={`gh-live${gh.live ? '' : ' snapshot'}`}>
                <i /> {gh.live ? 'LIVE VIA GITHUB API' : 'VERIFIED SNAPSHOT · DEC 2026'}
              </span>
            </div>

            <div className="gh-stats">
              <div className="gstat"><b>{gh.publicRepos}</b><span>Public repos</span></div>
              <div className="gstat"><b>{gh.followers}</b><span>Followers</span></div>
              <div className="gstat"><b>{gh.following}</b><span>Following</span></div>
              <div className="gstat">
                <b>{gh.repos.reduce((a, r) => a + r.stars, 0)}</b>
                <span>Stars earned</span>
              </div>
            </div>

            <div className="gh-repos">
              {gh.repos.map((r) => (
                <a key={r.name} className="gh-repo" href={r.url} target="_blank" rel="noreferrer">
                  <span>
                    <b>{r.name}</b>
                    <span>
                      {r.language && (
                        <>
                          <span className="lang-dot" style={{ background: LANG_COLORS[r.language] ?? '#a79d8e' }} />
                          {r.language} ·{' '}
                        </>
                      )}
                      updated {fmtDate(r.updated)}
                      {r.stars > 0 && <> · ★ {r.stars}</>}
                    </span>
                  </span>
                  <ArrowUpRight size={17} style={{ color: 'var(--amber)', flexShrink: 0 }} />
                </a>
              ))}
            </div>

            <p style={{ marginTop: '1.4rem', color: 'var(--muted)', fontSize: '0.9rem', display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <Github size={16} style={{ color: 'var(--amber)' }} />
              Full history, branches and contributions live on{' '}
              <a href={profile.socials.github} target="_blank" rel="noreferrer" style={{ color: 'var(--amber)', fontWeight: 700 }}>
                github.com/rohanshinde8080 ↗
              </a>
              <Star size={14} style={{ color: 'var(--amber)' }} /> Star a repo if it helps you!
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
