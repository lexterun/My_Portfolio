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
- `assets/`: portrait, supplied brand reference, generated DP favicon, local technology logo SVGs and the local Manrope display font.
- `scripts/build.mjs`: reproducible static build.
- `scripts/check.mjs`: post-build integrity checks for local links, anchors, assets, labels, fonts and metadata.
- `vercel.json`: build configuration and security response headers.

The contact form composes an email draft; it has no backend, tracking or submission database. The project illustrations are visual interpretations of the approved portfolio entries, not source screenshots or performance data. No school or employer affiliation is inferred from the original ID-card artwork.

## Engineering guidance

- [GSAP](https://github.com/greensock/GSAP), [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia/)
- [Hallmark](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/SKILL.md)
- [Apple HIG design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) and [motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance), especially image priority, semantic nav and script priority

GSAP is pinned and served locally; the motion preference is handled dynamically, allowing the static alternative when reduced motion is enabled. Project artwork is HTML/CSS. No third-party font requests, analytics, cookies or tracking are used. Manrope is served from the same origin with the platform-native body and fallback font.

## Change history

**20 December 2026 — Initial redesign:** Replaced obsolete portrait references, simplified and organised the existing content, rebuilt the identity card as a non-institutional portfolio badge, added GSAP animation and progressive enhancement, created responsive layouts, clarified project illustration provenance and contact form behaviour, added build and deployment configuration. The user confirmed the experience, projects and contact address for public release.

**20 December 2026 — Validation:** Production build and syntax passed. Chromium checked at 1440, 1280, 768, 390 and 320 px; no horizontal overflow, missing portrait or JavaScript errors. Mobile disclosure, Escape, project details, dynamic reduced motion and no-JavaScript rendering passed. Improved field contrast and keyboard focus after review. Production returned HTTP 200. Canonical metadata, robots.txt and sitemap were added after the verified hostname became available.

**20 December 2026 — Git source:** Adopted `lexterun/My_Portfolio` as the approved source repository, preserving the existing Vercel production URL and configuration.

**20 December 2026 — Skills update:** Updated the skills section and profile/SEO copy to reflect Dexter’s stated toolkit: frontend development, Figma, CSS, JavaScript, HTML, PHP, Cisco network topology, and SQL. Removed previously listed, unconfirmed framework and delivery-tool tags. Retained the existing layout and verified career history.


**20 December 2026 — Skills showcase:** Replaced decorative glyphs and tags with seven named technology marks within four responsive skill groups. HTML5, CSS3, JavaScript, Figma and PHP artwork is from [Devicon v2.18.0](https://github.com/devicons/devicon/tree/v2.18.0/icons) (MIT; PHP transparent padding trimmed; licence in `assets/skills/DEVICON-LICENSE.txt`). Cisco artwork is from [Simple Icons v16.41.0](https://github.com/simple-icons/simple-icons/blob/16.41.0/icons/cisco.svg) (CC0; tinted Cisco blue and trimmed transparent padding). All brand marks belong to their respective owners; identification is not an endorsement or a claim of certification. SQL is represented by an original neutral database pictogram, not a database vendor's logo. The existing GSAP version is unchanged: on viewport entry each group's marks settle in a brief staggered sequence; text stays visible, motion is disabled when reduced motion is requested, and asynchronous tweens are scoped to their matchMedia context.

Skills showcase validation: `npm test` passed (JavaScript syntax and static build). Chromium checked at 1440, 1280, 900, 768, 651, 650, 390 and 320 px; all seven image marks loaded, labels were retained, no horizontal overflow or clipped skill-card content was detected, and no network or JavaScript errors were recorded. Sampled motion frames confirmed staggered entry and clean resting transforms; dynamic reduced-motion changes and no-JavaScript loading passed. The new SVG image assets total approximately 10.6 KB uncompressed. No runtime libraries were added. Consult [Modern Web Guidance: motion](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md) and [image priority](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/performance/optimize-image-priority.md). Browser checks were Chromium-only; full frame-rate and real-user Core Web Vitals were not measured.

**20 December 2026 — Node.js skills extension:** Added the user-confirmed Node.js runtime to the backend and database group using the original Devicon v2.18.0 SVG. Updated site metadata and descriptions to clarify semantic HTML, responsive CSS layouts, client/server-side JavaScript, interface design and relational data. Adjusted logo width constraints for three-column strips on small screens. No new runtime dependencies or unconfirmed programming languages were added. `npm test` passed; Chromium verified at 1440, 768, 390 and 320 px (all eight logo images loaded, labels remained readable, no overflow, settled GSAP transforms and reduced-motion static state).


### 20 December 2026 — Hallmark and Apple design housekeeping

Scope: polish the existing layout and identity, not a new site. All approved career facts, project names and eight technology marks are retained. The original portrait and lanyard remain the visual signature.

- **Design system:** a single dark editorial palette, named semantic and illustration colour tokens, consistent control outlines, clear section headings, balanced Manrope display type and native system body type. Manrope Latin variable font is locally sourced from [Fontsource v5.3.2](https://www.npmjs.com/package/@fontsource-variable/manrope/v/5.3.2) (SIL Open Font Licence, included in `assets/fonts/MANROPE-LICENSE.txt`). No new runtime dependency. Main layout spacing follows multiples of four; the artwork's optical spacing is intentionally retained.
- **Content and trust:** reduced duplicate labels, simplified the hero and section titles, retained approved claims, and made the existing project-illustration disclosure visible before the projects. Sample dashboard bars are not analytics. The contact form still opens an email draft; it does not submit to a backend.
- **Accessibility and interaction:** solid navigation surface, active-link underline in addition to colour, visible focus, larger secondary control outlines and mobile professional labels, native page reading order, a static expanded mobile navigation without JavaScript, focus transfer to the destination heading when the enhanced menu closes, and native disclosure elements. The lanyard now swings only on request; only technology strips reveal on scroll. Reduced-motion changes cancel motion and restore focus if the swing button becomes unavailable.
- **Maintenance:** formatted HTML, CSS and JavaScript, removed the unused stage decoration and stale selectors, and extended `npm test` with a static link/ID/label/asset/font integrity check. Hallmark visual evidence is generated locally and excluded from version control and the production output.
- **References:** [Hallmark v2.0.0](https://github.com/Nutlope/hallmark/blob/main/skills/hallmark/SKILL.md), [Apple design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles), [accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [typography](https://developer.apple.com/design/human-interface-guidelines/typography) and [motion](https://developer.apple.com/design/human-interface-guidelines/motion). Apple principles are applied as web design guidance, not as a claim of native platform conformance.

| Audit measure | Before | After |
|---|---:|---:|
| Hallmark floor findings | 101 | 0 |
| Hallmark reflex findings | 83 | 0 |
| Hallmark warnings | 8 | 0 |

The same Hallmark sloplint v2.0.0 render audit was run at the source and locally served build. Hallmark retained 9/9 links, 3/3 fields, 14/14 script hooks and 5/5 figures; six headings were deliberately reworded in the stylesheet stamp. Two warnings about the lanyard's illustrated strap borders were dismissed as non-UI decoration; 28 non-blocking notes remain about optical artwork spacing, layout density and the professional-focus strip. Chromium passed 1920, 1440, 1280, 900, 768, 651, 650, 390 and 320 px tests; the heading and CTA fit the desktop fold, with no page overflow, missing logo/font assets or script/network errors. axe-core 4.10.3 reported zero selected WCAG 2.0/2.1 A/AA violations on the 1440px and 390px rendered pages. Mobile keyboard focus, Escape, native details, user-triggered GSAP and dynamic reduced motion, and no-JavaScript navigation and logos passed. `npm test` (build, syntax, integrity) and `git diff --check` passed. Automated inspection is not full accessibility certification; screen readers, Firefox, Safari and field performance remain untested.

The highest-value remaining content improvement is real, approved project screenshots or case-study evidence replacing the clearly labelled illustrations.

### 20 December 2026 — Developer colour system

Replaced the single violet editorial treatment with a midnight navy canvas (`#0b1220`), cool off-white text (`#f1f6ff`), and electric cyan primary accent (`#63e6ff`). The hero highlights its final word in solid cyan. A low-contrast 32px blueprint grid and directional blue light sit behind the existing portrait badge; its strap and monogram were recoloured, and the 128px favicon was regenerated from the header monogram. Browser theme colour, navigation state, buttons, contact controls and focus rings follow the shared tokens.

The four named skill groups use distinct surfaces and foregrounds: cyan for frontend, violet (`#c5b6ff`) for UI design, mint (`#84edba`) for backend and databases, and amber (`#ffd18b`) for networking. These colours identify categories, not proficiency levels; labels and original technology marks remain intact. Project illustrations retain their own art direction. Kept the existing GSAP interaction and logo reveals without adding a dependency, animated colour cycling, or background loops. See [Modern Web Guidance: accessible colour](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/visual-design/color.md).

Validation: `npm test` passed with 37 explicit palette contrast pairs (4.5:1 for text, 3:1 for control boundaries and focus where applicable), and verified browser theme colour and 17 unique IDs. Selected automated WCAG 2.0/2.1 A/AA axe checks returned zero violations at 1440px and 390px. Chromium was checked across nine widths (320px to 1920px), including keyboard navigation, active section anchors, native details, all eight logos, GSAP interaction, runtime reduced motion, no-JavaScript rendering, and script/network integrity. Visual inspection covered desktop and mobile hero, skills and the full desktop composition. Hallmark v2.0.0 render audit: zero failures, zero reflex findings, zero warnings; the two previously dismissed lanyard illustration findings and 28 existing non-blocking notes remain. No career facts or skills were added or removed. Firefox, Safari, screen readers and real-user performance remain untested.

### 20 December 2026 — Developer palette finishing pass

Tightened desktop hero spacing so the professional-focus strip begins within the first viewport on the tested 1440 × 900 layout; mobile maintains the existing stacked reading order. Emphasised the already approved availability statement using mint, adjusted skill-card internal spacing without reducing logo sizes, clarified contact-link underlines and native project disclosure hover treatment, and provided a matching active/hover state for the mobile menu.

Extended the existing user-triggered GSAP 3.13.0 badge swing into a brief three-phase settling sequence with a synchronised, decorative stage light. Only rotation and opacity animate, no new plugins or dependencies were introduced, and the 0.9-second interaction does not loop. Repeat presses during the active timeline are ignored; the card and light return to CSS resting values. The matchMedia cleanup cancels the timeline and restores static state and focus when reduced motion is requested. Nothing animates on hover or page load except the existing one-time skill mark reveals on viewport entry. See [GSAP timeline](https://www.gsap.com/docs/v3/GSAP/Timeline/) and [Modern Web Guidance: motion](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/motion.md).

Validation: `npm test` passed (39 explicit palette contrast pairs and 17 unique IDs); `git diff --check` passed. Chromium verified the existing nine viewport widths (320–1920px), desktop first-fold hierarchy, all eight technology marks, no horizontal overflow, menu navigation and focus, native details, no-JavaScript rendering, and no network or script errors. Selected axe WCAG 2.0/2.1 A/AA checks returned zero violations at 1440 and 390px. Additional checks sampled the stage light during motion and verified its resting opacity, repeated activation, runtime reduced-motion cancellation and focus recovery, and forced-colour visibility. Screen-reader, Safari, Firefox and real-user performance testing remain outside the completed checks.

Hallmark v2.0.0 render audit retained zero failures, zero reflex findings, and zero warnings. The existing two dismissed strap-decoration findings and 28 non-blocking notes remain; all links, form fields, hooks and figures were retained.
