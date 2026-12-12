# Data Portfolio · demo site

A responsive, dark-first portfolio for a fictional data analyst / BI developer / data engineer. It follows the supplied reference's professional section flow and teal–violet visual identity while using a distinct demo identity. All metrics, contact details, employers, institutions, certificates, and URLs in the portfolio data are placeholders.

## Run and build

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm build
```

The development preview uses Vite on port 3000. `pnpm build` type-checks, creates the production assets, and then prerenders the React page into `dist/index.html` so the core page content and structured data exist before JavaScript runs.

## Replace demo content

Edit `src/data/portfolio.ts` to change the sample identity, roles, contact details, social links, hero copy, and statistics. Replace `profileImage` with a real, licensed portrait URL or a local public asset. Edit `src/data/projects.ts`, `src/data/skills.ts`, `src/data/journey.ts`, and `src/data/credentials.ts` for case studies, qualitative skills, professional milestones, education, and credentials. The components read from these data modules rather than embedding personal details.

The contact form is front-end-only: it validates fields and displays a local toast but does not transmit the message. Connect a backend or email provider before using it for real inquiries. Project case-study previews and their figures are illustrative; GitHub buttons open a search for related public repositories rather than claiming to link to a real personal repo.

## SEO and launch checklist

The production build emits meaningful prerendered page HTML, title/description, social metadata, Person and WebSite JSON-LD, `robots.txt`, `sitemap.xml`, favicon, and the Webdev route manifest. The sitemap and robots file use the reserved `portfolio.example` placeholder; replace it with the verified public origin before publication. A canonical URL and absolute Open Graph URL/image are intentionally not emitted until a real public domain is configured. Replace all demo identity, metrics, credentials, sample contact points, and social destinations before public use.
