# Phase 3 — Architecture (as implemented)

## Component tree (App assembly order = reference order)

```
App (Loader · Lenis+GSAP setup · Cursor)
└── Navbar            fixed nav + blackscreen + fullscreen menu
└── main
    ├── Hero          .page1 — loader numbers, rolling headline, 3D canvas behind, socials
    ├── About         .page3 — #aboutme char-scrub text, photo, resume button, GitHub stats line
    ├── Skills        .page5 split pin + .page5-skill marquee (desktop) + .center pills (mobile)
    ├── Projects      .page4 pinned featured ×3 + .mini-project-page light cards ×5
    ├── Education     .page6 pinned horizontal title + 3 edu-box cards
    └── Contact       .page2 social rows (mouse-follow preview) + mailto form
└── Footer            © year + live clock + social rolling links
```

Shared primitives (`components/ui.tsx`): `RollingText` (reference `.frameFor` roll). Legacy `Reveal`/`SectionHead` retained only so unused v2 files (`Experience`, `Achievements`, `GithubActivity`, `Terminal`) still compile.

## Data flow
Components read only from `src/data/profile.ts` (`profile`, `projects`, `education`, `githubSnapshot`). No hard-coded personal strings in components except reference-slot labels (e.g. "based in shirdi, india" in Hero, mini-project extras in Projects).

Reference slot → data mapping (examples): hero bottom-left → `currently pursuing mca…` (San jivani); featured projects → `projects[0..2]`; mini projects → `projects[3..5]` + Cognifyz/Bookstore entries; education boxes → `education[0..2]` (SSC folded out, documented); contact rows → `profile.socials`.

## Decision log (defaults adopted)
| # | Decision | Choice |
|---|---|---|
| D1 | 3D placement | Existing `Scene3D`, recolored monochrome, hero-background only, opacity .32, lazy chunk; off under reduced-motion / when hero off-screen |
| D2 | Smooth scroll | Lenis (Locomotive successor) + GSAP ticker + `ScrollTrigger.update`; Locomotive v3 avoided (unmaintained, React 19 risk) |
| D3 | Extra v2 sections | Folded: stats → About line/pills; Experience → mini-projects; Terminal removed from hero |
| D4 | Terminal | Not shown in reference UI (file retained, unused) |
| D5 | Education 3 boxes | MCA/BCA/HSC like reference; SSC remains in `profile.ts` data |
| D6 | Contact backend | Existing mailto-compose preserved (no Web3Forms key copied from reference) |
| D7 | Phone | Kept in data file, not displayed (reference shows none) |

## CSS architecture
Single `src/styles.css`: reference tokens → desktop rules (reference class names kept: `.page1/.page3/.page5/.page4/.page6/.page2/.bounding/.frame/.sk/.edu-box/.element`) → one `@media (max-width:900px)` block mapped from reference `mobile.css` → `prefers-reduced-motion` block.

## Animation ownership
GSAP/ScrollTrigger: all scroll-driven work (pins, scrubs, parallax, cursor, contact hover). Framer Motion: loader exit only. Lenis: smooth wheel + anchor `scrollTo` for menu/logo.
