# Architecture & Design

## Approved direction
This project follows the confirmed blueprint and the provided BI-portfolio reference. It preserves the source's professional data-storytelling content structure, teal identity, violet CTA accent, floating skill chips, and clean card rhythm while translating the brief's explicit dark-theme requirement into a deep, premium analytics interface.

## Reference review
Source: [Sara Eldamarany · BI Developer portfolio](https://saraeldamarany.github.io/Portfolio-BI-Developer/). The reference's page flow moves from a two-column profile hero to a story/about section, timeline, categorized skills, case-study cards, credentials, and contact. Its light default screenshot uses teal/mint accents, violet emphasis for primary actions, circular portrait framing, and small floating skill labels. The implementation retains those recognizable patterns while following the attached brief's dark-first requirement.

## Design system
- **Design movement:** Modern data editorial / dark glass analytics.
- **Core principles:** Clear hierarchy; data-first storytelling; quiet, purposeful motion; demo content is easy to replace.
- **Color philosophy:** Deep navy surfaces focus attention on project work; bright mint-teal signals data expertise and progress; violet is reserved for primary actions and selected highlights. Keep gradients restrained and preserve high text contrast.
- **Palette:** `--bg: #080d18`, `--surface: #0d1525`, `--surface-raised: #111d30`, `--line: rgba(143, 166, 193, .16)`, `--text: #eef4fb`, `--muted: #93a3b8`, `--teal: #18b7a5`, `--teal-soft: #8adfd3`, `--violet: #7868ff`.
- **Layout paradigm:** Centered editorial canvas with a two-column hero, asymmetric right-side portrait composition, full-width section chapters, and a responsive project grid; timeline and project work carry more visual weight than generic metrics.
- **Signature elements:** A ring-framed portrait with teal/violet atmospheric glow; fine, dotted data-grid texture; small floating capability cards echoing the reference's hero chips.
- **Interaction philosophy:** Functional section navigation, project filtering, responsive menu, carousel controls, and validated demo form; tactile hover/focus feedback without hiding content.
- **Animation:** Short opacity/translate reveals and small image/card lift; no scroll hijacking or expensive background animation; disable nonessential movement under `prefers-reduced-motion`.
- **Typography system:** Space Grotesk for expressive display headings, Manrope for legible interface/body copy, with system sans fallbacks and `font-display: swap`.
- **Brand essence:** A practical data builder who turns fragmented signals into decisions; precise, curious, dependable.
- **Brand voice:** Clear, specific, confident. Example lines: “From raw data to decisions people can trust.” “Explore the work behind the numbers.”
- **Wordmark & logo:** A compact rounded square containing a three-bar signal and upward data line, paired with the demo name.
- **Signature brand color:** Mint teal `#18b7a5`.

## Technical architecture
- React + TypeScript + Vite, with Tailwind CSS 4's Vite plugin and custom CSS design tokens.
- Static one-route portfolio with semantic HTML and reusable components; no backend or database.
- Project facts live in focused TypeScript files under `src/data/`; layout and interactions live under `src/components/` and `src/sections/`.
- `scripts/prerender.ts` uses Vite's SSR module loader and React's `renderToString` after client compilation to create meaningful HTML in `dist/index.html` for crawlers.
- Swiper powers the featured-project strip; React Hook Form + Zod validate the demo-only contact form; Sonner reports local demo submission; Motion handles restrained reveals.
- SEO includes useful initial HTML, metadata, structured data, favicon, robots.txt, sitemap.xml and the Webdev route manifest. No unconfigured canonical origin is invented.

## Project structure
```text
public/                 Static image, favicon, robots, sitemap, route manifest
src/data/                Centralized demo portfolio, projects, experience, education, skills, certificates
src/components/          Reusable navigation, section heading, cards, buttons, footer
src/sections/            Hero, about, journey, skills, projects, education, certificates, contact
src/hooks/               Reduced-motion and scroll section state helpers
src/styles/              Theme and responsive styling
scripts/prerender.ts     Build-time HTML rendering for crawlers
```
