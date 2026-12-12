# Product Requirements

## Product outcome
Create a complete, premium, responsive single-page portfolio for a demo data analyst / BI developer / data engineer, inspired by the supplied portfolio's content and overall visual identity.

## Experience and content
- Fixed/sticky responsive navigation with Home, About, Journey, Skills, Projects, Certificates, and Contact links; active-section feedback; mobile menu; Hire Me CTA.
- Hero with a fictional demo identity, role summary, CTAs, social links, portrait, floating skill chips, and configurable headline stats.
- About summary and differentiating strengths; professional journey timeline; categorized technical/professional skills; filterable portfolio project cards and a featured carousel; certifications; education; contact details and footer navigation.
- Project examples cover BI dashboards, SQL/database design, Python analytics, ETL/data engineering, and AI.
- All personal/portfolio facts stay in centralized TypeScript data files and are obviously fictional/demo content. Do not copy the reference owner's name, contact details, or biography.
- Form validates Name, Email, Subject, and Message. Submitting only demonstrates local UI success; no message is sent. A visible note must clarify this.
- Links without configured external destinations remain clearly non-actionable rather than presenting fake functionality.

## Design and accessibility
- Dark-first premium visual design as requested in the attached brief, retaining reference-inspired teal/mint and violet accents, ring-framed hero portrait, floating skill chips, and portfolio-first narrative.
- Responsive from narrow phones to wide desktops; avoid horizontal overflow.
- Semantic landmarks/headings, labelled form fields, keyboard access, visible focus states, accessible button names, useful image alt text, sufficient contrast, and reduced-motion support.
- AOS provides one-time scroll reveals (fade-up primarily, with occasional fade-left/right), staggered lightly and refreshed for lazy or dynamically rendered content; all content remains visible if scripts fail.
- Motion provides restrained hero entrance/stat-count and component-level hover/tap interactions; all movement respects `prefers-reduced-motion` and does not compete with AOS on the same element.
- Certificates use an accessible Swiper carousel: autoplay every 3.5s, 800ms transition, loop only with at least three records, pause on hover, continue after manual navigation, and show 1/2/3 cards on mobile/tablet/desktop. Keep the existing clearly labeled demo records.

## Implementation
- React, TypeScript, Vite and Tailwind CSS; reusable components and strict typing.
- Swiper for featured work and certificate slides; AOS for scroll reveals; Motion for restrained interaction/hero motion; Lucide icons; React Hook Form + Zod form validation; Sonner for demo-success notifications. Avoid large chart frameworks unless they materially improve the site.
- Static site; no server, database, authentication, email service, or external submission claims.
- Main route includes substantive HTML before client JavaScript through build-time prerendering.
- SEO: title/description, social metadata, structured Person/WebSite data, favicon/theme color, robots.txt, sitemap.xml, route manifest, and canonical URL matching the confirmed production origin `https://portfolio-data-analysis-ashen.vercel.app/`.
- Verify typecheck, production build, prerender output, development HTTP response and core interactive behavior where feasible.

## Deliverables
A running managed preview project with complete source, centralized editable demo data, setup/run/build instructions, and an implementation summary covering structure, dependencies, features, SEO/performance and demo-data replacement.
