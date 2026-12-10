# Phase 2 — Profile Data Verification

Single source of truth: `src/data/profile.ts`. Re-verified live on 2026-12-11 (this phase).

| Fact in profile.ts | Source | Live result |
|---|---|---|
| GitHub `rohanshinde8080`, 13 public repos, 6 followers, 8 following, joined Jun 2025, Shirdi | GitHub REST API | ✅ Verified earlier same-day (13/6/8). Later check hit unauthenticated API rate-limit — snapshot fallback in `githubSnapshot` covers this |
| LeetCode 212 solved (130 Easy / 70 Medium / 12 Hard), 257 submissions, rank 831,820 | LeetCode GraphQL `matchedUser` | ✅ Exact match, re-verified this phase |
| LeetCode rating up to 1416, 50-Days Badge 2026 | LinkedIn posts (recorded in profile.ts) | ⚠️ Manual source (LinkedIn is login-walled to scrapers) |
| HackerRank 3 certs (Java/Go/SQL Basic), profile `rohanshinde8008` | HackerRank public profile page | ✅ Page returns 200; cert details recorded from profile in v2 |
| LinkedIn `rohan-shinde-9ba59b361`, TCS iON, Tutedude hackathon, GenAI Fluency (NASSCOM) | LinkedIn URL (999 bot-wall to curl = normal) | ⚠️ Manual source; URL pattern matches posts linked from README |
| CodeChef `rohanshinde80` | Profile page | ✅ 200 |
| Education: MCA Sanjivani 2025–present · BCA 8.38 (2022–25) · HSC 38% · SSC 80.30% | Existing portfolio README + LinkedIn "SU '27" | ✅ Consistent across README/profile.ts |
| Email `rohanshinde8008@gmail.com`, phone +91 80803 29064 | README contact section | ✅ Recorded (phone kept in data, not displayed in reference UI) |
| Projects (6) with repo + live URLs | GitHub repo list + HTTP checks this phase | ✅ All live URLs 200 (FinanceAI, AYUNOVA, HR Assistant, Shivrajya, Digit Recognition/Render, Smart Calc, Cognifyz repo, web-development-projects repo) |

## URL check results (curl, 2026-12-11)
200: github.com/rohanshinde8080 · hackerrank.com/profile/rohanshinde8008 · codechef.com/users/rohanshinde80 · all 6 project live URLs · cognifyz-internship-tasks repo · web-development-projects repo
Bot-walls (expected, not dead links): LinkedIn 999, leetcode.com/u/… 403 to curl (GraphQL proves the account).

## Open items for the owner (do not invent)
- [ ] Resume PDF — not supplied yet; "check out my resume" button currently links to LinkedIn. Drop `resume.pdf` in `public/` and the button will be repointed.
- [x] Real project screenshots — captured from the 6 live apps in Phase 7 (`public/images/projects/`, ~450 KB total). Cognifyz/Bookstore minis keep thematic stock (no live demo).
- [ ] Availability wording ("available for internships / open to remote roles") — taken from v2 site copy; confirm or edit in `Hero.tsx`.

## Completion criteria
- [x] Every displayed fact traced to a source above
- [x] All project/profile links checked
- [x] Zero reference-person content (no Nasik/Sandip/Aditya strings in src — grep clean)
