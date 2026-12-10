# Phase 9 — Test Report & Deploy

Date: 2026-12-11 · Build: `npm run build` (tsc + Vite) ✅ · Preview: production `dist/` on localhost

## Functional tests (in-app Chromium, fresh tabs)
| Test | Result |
|---|---|
| Loader → hero reveal (boundElem masks, rolling headline) | ✅ |
| Full-screen menu open/close, Esc close, click "projects" → menu closes, lands at `#projects` (top=0) | ✅ |
| Hero links (LinkedIn/GitHub/LeetCode), availability lines, arrows | ✅ |
| About char-scrub reveal + GitHub stats line | ✅ Stats show snapshot fallback (13 repos · 6 followers) when API rate-limited (403) |
| SKILLS split pin, marquee lines | ✅ |
| Projects pin (desktop) with real screenshots (FinanceAI login, AYUNOVA dashboard, HR landing) | ✅ All images load |
| Mini-project hover overlays (Shivrajya, Digit Recognition, Smart Calc screenshots) | ✅ |
| Education pin + horizontal title + cards | ✅ |
| Contact rows + form (mailto compose preserved) | ✅ |
| Footer live clock | ✅ |
| Console errors | Only resource error = GitHub API 403 (rate-limit, handled with fallback) |

## Lighthouse (this tool does not run performance scoring)
- Accessibility 91–98 across runs (heading-order fixed; small timing variance in audits)
- Best Practices 100 · SEO 100 (after adding `public/robots.txt`)
- Performance: Three.js is a separate lazy chunk (886 KB raw / 239 KB gzip, loaded only in hero view); main bundle 519 KB raw / 173 KB gzip — chunk-size warning expected for Three.js apps.

## Responsive
- Desktop 912px viewport: all sections verified by screenshot.
- Mobile: Edge-headless 480×900 screenshot verified (menu stacking, 12vw hero type fits, links column). The 390px Edge capture is cropped by a headless min-window artifact; all mobile sizing is vw-based so ratios hold at 390px. Real-device check still recommended.

## Known limitations / manual checks remaining
- Contact form opens the visitor's mail app (mailto) — no backend key configured (by design D6).
- Resume button links to LinkedIn until a `resume.pdf` is added to `public/`.
- Cognifyz/Bookstore mini cards use thematic stock photos (no live demo exists).
- iPhone Safari / real-device pass recommended before announcing.

## Deploy (done 2026-12-11)
- `main` pushed: commit `7baca27` (source). Remote verified via `git ls-remote`.
- GitHub Pages fixed & live: built `dist/` published to `gh-pages` branch (commit `7086386`), Pages source switched `main /` → `gh-pages /` via API, rebuild triggered. **Live: https://rohanshinde8080.github.io/portfolio-website/** (verified in browser: hero/3D/sections render, only handled GitHub-403 resource error).
  - ⚠️ Future deploys: rebuild (`npm run build`), copy `dist/` to `gh-pages` branch, push. Pushing source to `main` alone does NOT update Pages.
- Vercel URL (`portfolio-website-rohan-shinde.vercel.app`) returns a login page to unauthenticated visitors = Deployment Protection/SSO is ON for that project. To make the Vercel URL public: Vercel Dashboard → project → Settings → Deployment Protection → turn off Vercel Authentication for Production (owner action, not settable from git). GitHub Pages above is public now.
Rollback: previous amber v2 backup at `Temp/opencode/backup-v2-amber/`, plus git history before this commit.
