# Phase 1 — Reference Audit

Source: https://github.com/aditya-deokar/Aditya-Deokar-Portfolio.git (cloned 2026-12 to temp for analysis)
Files inspected: `index.html` (704 lines), `style.css` (1065), `mobile.css` (477, `@media max-width:900px`), `script.js` (809). No build step; GSAP 3.12.5 + Locomotive Scroll 3.5.4 via CDN, Remixicon icons.
Backup of the previous (amber v2) portfolio: `Temp/opencode/backup-v2-amber/` (src + index.html + package.json).

## Design tokens (cloned into src/styles.css)

| Token | Reference value |
|---|---|
| Background / text | `#000` / `#fff` |
| Muted / borders | `#888` |
| Light section + selection | `#dfdcdc` |
| Panels / inputs | `rgba(60,58,58,.42)` |
| Menu overlay | `rgba(5,5,5,.797)` + `backdrop-filter: blur(100px)` |
| Font | Open Sans (300–800) only, `text-transform: uppercase`, `h4` = 1vw/500/letter-spacing 1px |
| Type scale | hero 9vw · SKILLS split 20vw · EDUCATION 26vw · Projects 12vw · marquee 7vw · contact rows 7vw · menu links 7.7vw |
| Gutters | 3vw horizontal padding (nav, hero bottom, footer) |
| Breakpoint | 900px (`mobile.css`); pinned-section JS variants use 768px in reference |

## Section inventory (reference order → implemented component)

1. `.loadNo` counter row → `Hero` (numbers row) + full-screen `Loader` in `App`
2. Fixed nav (logo, `menu+`) → `Navbar`
3. `.blackscreen` + `.menu` fullscreen menu → `Navbar` (About/skills/projects/Education + resume/contact)
4. `.page1` hero → `Hero` (rolling big frame, right-aligned line 2, availability lines, social links, down arrows)
5. `.page3` about → `About` (`#aboutme`, photo right, resume button)
6. `.page5` SKILLS split reveal → `Skills`
7. `.page5-skill` marquee → `Skills` (desktop; hidden ≤900px like reference)
8. `.center` skill pills → `Skills` (mobile slot like reference: `display:none` desktop, flex ≤900px)
9. `.page4` pinned projects ×3 → `Projects` (pinned scrub desktop; static stacked cards mobile)
10. `.mini-project-page` light `#dfdcdc` hover cards → `Projects`
11. `.page6` EDUCATION pinned horizontal + 3 hover cards → `Education`
12. `.page2` social rows + contact form → `Contact` (floating preview image follows cursor, rotation clamped ±20°)
13. `footer` © + live clock + links → `Footer`

## Animation inventory (reference `script.js` → implementation)

| Reference function | Implementation |
|---|---|
| `page1Animation` (loader numbers, `.boundElem` reveal, frame hover lerp) | `Hero` GSAP timeline + CSS rolling frame |
| `BreakSpan` + `textAnimation` (per-letter `.frameFor` roll) | `ui.tsx` `RollingText` (stacked duplicate, no DOM splitting) |
| `mouseFollower` (`.circle`, scale 8× over `.title1`) | `Cursor.tsx` (gsap.quickTo, difference blend) |
| `menuAnimation` + locomotive `scrollTo` clicks | `Navbar` CSS sweep transitions + Lenis `scrollTo` |
| `page3Animation` (about per-char scrub) | `About` React char spans + ScrollTrigger scrub |
| `page5Animation` (SKILLS split pin) | `Skills` pinned timeline (desktop) |
| `skillShowcase` (pill blur→clear) | `Skills` ScrollTrigger stagger |
| `page4Animation` (projects pin, mobile/desktop values) | `Projects` gsap.matchMedia pin (desktop), static (mobile) |
| `educationAnimation` (pin, horizontal title, card hover expand) | `Education` pinned timeline + CSS hover |
| `page2Animation` (contact rows floating image) | `Contact` mousemove handler, rotate clamp ±20° |
| `displayTime` (footer clock) | `Footer` 1s interval |
| `locomotiveAnimation` (smooth scroll + scrollerProxy) | Lenis + `ScrollTrigger.update` on scroll (App) |

## IP boundaries applied
Reimplemented layout/look in React; did **not** copy Aditya's photo, his LinkedIn/GitHub screenshot images, his Web3Forms access key, or his personal text (Nasik, Sandip University, SaiVijay Art). Project imagery replaced with Rohan's content.

## Completion criteria
- [x] Every reference section/animation mapped above
- [x] Token table extracted and applied in `src/styles.css`
- [x] Previous site backed up before rewrite
