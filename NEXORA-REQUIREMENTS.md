# NEXORA — Product requirements and Claude Code handoff

**Tagline** — Understand what's next.  
**Homepage headline** — The future of AI. Beautifully understood.

NEXORA is a responsive AI intelligence website for people who want to understand AI news, discover models, follow companies, learn through short videos, and discuss developments. Build the website for macOS, Windows, iPhone, Android, and tablets. Dedicated iOS and Android apps come later. Consider desktop apps after the web product proves its value.

## Product areas

| Area | Purpose |
| --- | --- |
| Home | Featured stories and a daily intelligence feed, with personalization added later |
| Stories | Editorial AI news with clear explanations and source links |
| Moments | Swipeable educational AI videos, 30–120 seconds each |
| Models | Model profiles, comparisons, and release histories |
| Companies | Company and leadership profiles, announcements, and timelines |
| You | Followed interests, bookmarks, preferences, and daily briefings |

Introduce discussions inside Stories, Moments, and model pages. Design the backend and APIs so future native apps can reuse them. Consider installable web app support after the first homepage.

## Milestone 1 — Build the homepage

Build the first working, interactive NEXORA homepage. Start with the cinematic hero, featured AI stories, and previews of the other product areas. Use clearly identified sample content for the local preview. Keep navigation functional, with homepage section links for features that are still previews. The original approved mockup is a separate reference. If it is unavailable, use the visual direction below and report any visual decisions you had to make.

- Use a premium editorial look with a light default theme and a carefully designed dark mode. Use Geist or Inter, a clear type hierarchy, generous spacing, and restrained accents.
- Use the NEXORA orb as a signature hero element. Keep motion fluid and lightweight, with a reduced-motion experience.
- Support touch, mouse, keyboard navigation, and screen readers. Check small phone and desktop layouts for readability, visible focus, and overflow.
- Use Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui and Radix where useful, Lucide icons, and Motion for React or CSS for animation. Check dependency compatibility before installing.
- Optimise hero assets and lazy-load below-the-fold media. Target LCP ≤ 2.5 seconds, INP ≤ 200 ms, and CLS ≤ 0.1 at the 75th percentile once field data exists. Aim for smooth interactions on lower-powered phones as well as high-refresh-rate displays.
- Run the available lint, type, build, and browser checks. Verify navigation, theme controls, keyboard interaction, and reduced motion. Report which browsers and viewport sizes were actually checked. Safari, Chrome, Firefox, and Edge are the wider project targets.
- Keep this milestone local. Live feeds, accounts, database integration, full Moments playback, and public deployment belong to later milestones. Ask before using paid services or deploying publicly.

## Roadmap after the homepage

1. Build the source-backed Stories reading experience.
2. Add Moments, with only the active video playing and efficient loading.
3. Build the intelligence hub for models, companies, people, comparisons, and timelines.
4. Connect real AI news sources and add search.
5. Add accounts, personalization, saved content, followed interests, and briefings.
6. Add contextual community discussions and validate accessibility, performance, and security before public beta.

The planned backend uses PostgreSQL with Drizzle, Supabase Auth and Storage, PostgreSQL full-text search, RSS and approved news APIs, scheduled workers, and a provider-agnostic LLM summarisation layer. The wider plan includes Vitest and Playwright for testing, Vercel and Supabase for deployment, and Sentry with privacy-conscious analytics. Add these as their milestones require them.

## Prompt to paste into Claude Code

> Read NEXORA-REQUIREMENTS.md completely. Start Milestone 1 and build the responsive NEXORA homepage. Inspect the project folder first and scaffold the app if needed. Use the approved design reference if I provide it, otherwise follow the visual direction in the brief. Implement the homepage locally, run the relevant checks, and verify the main interactions at phone and desktop sizes. Then give me the exact command and local URL to preview it, plus a short account of what you verified. Keep the work local and ask before using paid services or deploying publicly.
