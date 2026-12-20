# Dexter H. Pamplona — Software Developer Portfolio

A lightweight, responsive portfolio built with semantic HTML, CSS and vanilla JavaScript. The design uses Dexter’s supplied portrait and a custom animated portfolio card. The project is prepared for Vercel and runs without an application framework.

## Run locally

```bash
npm ci
npm test
npm start
```

Open http://localhost:4173. The build copies source files and the locked GSAP 3.13.0 library into `dist/`.

## Deploy on Vercel

- GitHub repository: [`lexterun/My_Portfolio`](https://github.com/lexterun/My_Portfolio).
- Connect this repository to the existing `dexter-pamplona-portfolio` project in the Dexter Vercel team; do not create a duplicate project.
- Framework preset: Other. Build command: `npm run build`. Output directory: `dist`. Install command: `npm ci` or Vercel default.
- Select `main` as the production branch for deployment on push.
- Production URL verified: https://dexter-pamplona-portfolio.vercel.app/. If you change the public domain, update canonical and social metadata, robots.txt and sitemap.xml.

GitHub is the source of truth and is connected to the existing Vercel project; pushes to `main` trigger production deployments.

## Source guide

- `index.html`: approved portfolio content, native project disclosures, contact form and metadata.
- `styles.css`: design tokens, grid layouts, responsive navigation, visual project illustrations and accessibility styles.
- `script.js`: navigation, active section detection, mailto draft composition and scoped GSAP motion. No scripts required to read content.
- `assets/`: portrait, supplied brand reference and generated DP favicon.
- `scripts/build.mjs`: reproducible static build.
- `vercel.json`: build configuration and security response headers.

The contact form composes an email draft; it has no backend, tracking or submission database. The project illustrations are visual interpretations of the approved portfolio entries, not source screenshots or performance data. No school or employer affiliation is inferred from the original ID-card artwork.

## Engineering guidance

- [GSAP](https://github.com/greensock/GSAP), [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia/)
- [Hallmark](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/SKILL.md)
- [Apple HIG design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) and [motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance), especially image priority, semantic nav and script priority

GSAP is pinned and served locally; the motion preference is handled dynamically, allowing the static alternative when reduced motion is enabled. Project artwork is HTML/CSS. No external fonts, analytics, cookies or third-party tracking were added.

## Change history

**20 December 2026 — Initial redesign:** Replaced obsolete portrait references, simplified and organised the existing content, rebuilt the identity card as a non-institutional portfolio badge, added GSAP animation and progressive enhancement, created responsive layouts, clarified project illustration provenance and contact form behaviour, added build and deployment configuration. The user confirmed the experience, projects and contact address for public release.

**20 December 2026 — Validation:** Production build and syntax passed. Chromium checked at 1440, 1280, 768, 390 and 320 px; no horizontal overflow, missing portrait or JavaScript errors. Mobile disclosure, Escape, project details, dynamic reduced motion and no-JavaScript rendering passed. Improved field contrast and keyboard focus after review. Production returned HTTP 200. Canonical metadata, robots.txt and sitemap were added after the verified hostname became available.

**20 December 2026 — Git source:** Adopted `lexterun/My_Portfolio` as the approved source repository, preserving the existing Vercel production URL and configuration.

**20 December 2026 — Skills update:** Updated the skills section and profile/SEO copy to reflect Dexter’s stated toolkit: frontend development, Figma, CSS, JavaScript, HTML, PHP, Cisco network topology, and SQL. Removed previously listed, unconfirmed framework and delivery-tool tags. Retained the existing layout and verified career history.
