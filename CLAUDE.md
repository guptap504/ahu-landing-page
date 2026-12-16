## Design Context

### Users
C-suite executives, facility heads and procurement decision-makers evaluating cooling for data centers, commercial IT parks and pharma manufacturing. They arrive seeking confidence that Garvata is a mature, reliable vendor. They care about ROI, energy cost savings, uptime and operational simplicity — not technical deep-dives. The interface should help them quickly understand value, find their industry, and reach out.

### Positioning
"AI native cooling": Garvata pairs AI control (Cooling OS for data centers, GarvataAI for AHUs) with its own EC fans and controllers. Be honest about availability — every product carries a status badge (Available now / Early access / In development / Planned). Cooling OS is early access; the EC motor is in development; precision cooling units (CRAH/CRAC/CDU) are planned. Don't publish case-study figures or partner logos until cleared.

### Site structure (modelled on refroid.com)
- `/` Home — viewport-filling dark hero, intro + stat cards, industry solutions routing cards, how it works, ROI callout.
- `/solutions/:industry` — centred intro, then one rounded container with industry tabs (data-centers, commercial, pharma). Each panel: intro (owning the page `<h1>`), industry sections, key capabilities, "Explore products" cards and related engineering guides. Tabs are links; they keep scroll position via `state={{ keepScroll: true }}`.
- `/contact` — the only contact form (Delhi, India office + `hello@garvata.com`). Internal links pass `state={{ from: context }}` to `/contact` (see `src/content/contact.ts`) so crawlers only see clean `/contact` URLs while `/contact?from=<context>` continues to work for external links. The layout's `ContactBand` adds a "Talk to us" band above the footer on every other page — pages never render contact sections themselves.
- `/demo` — walkthrough video (`VideoObject` JSON-LD) and live demo link.
- `/products` — every product as an alternating text/media row, plus EC fan gallery, PDFs, capabilities and related guides.
- `/blog` and `/blog/:slug` — Markdown posts in `src/content/blog/<slug>.md` (front matter documented in `src/content/blog.ts`; `draft: true` hides a post). Every public route (commercial pages, `/blog`, `/blog/:slug`, and `404.html`) is prerendered to static HTML at build time via `src/entry-server.tsx` and `vite.config.ts`, with dynamic git-backed `<lastmod>` dates in `sitemap.xml`. Every figure in a post links to a source in its closing "Sources" list; posts follow the same availability and case-study rules as the rest of the site. Posts are India-focused, authored by `Garvata Labs` (no named author bylines). Worked examples use ₹10 per unit (kWh), 8,760 h for 24x7 loads, a data center PUE of 1.3–1.4 and the CEA grid factor of 0.71 tCO₂/MWh. Call EC motors "IE5-equivalent", never "IE5 certified" (IEC TS 60034-30-2 excludes motors integrated into fans), and don't state IE3 as India's legal minimum (it is IE2).
- `/calculate` (ROI calculator) — linked from the nav, footer, home page, commercial pages and AHU retrofit guides.
- Every route renders inside `SiteLayout` (persistent nav, footer, contact band); routes are lazy-loaded (preloaded before initial mount so prerendered HTML never flashes) and prefetched after first interaction.
- Page titles end with ` | Garvata Labs` (target 50–60 total characters with primary search terms; blog posts can set `seoTitle` and `metaDescription` in front matter). Pass the descriptive title prefix to `usePageMeta`, which adds the suffix and keeps the description, canonical URL, Open Graph/Twitter tags and route JSON-LD in sync.
- Product names, summaries, images and status live in `src/content/catalog.ts`. Shared layout pieces live in `src/components/site/`; industry panels in `src/components/solutions/`.

### Brand Personality
**Clean, Professional, Reliable.** Understated elegance that signals maturity and dependability — a trusted partner for critical infrastructure. The tone is composed, confident, and precise without being cold.

### Aesthetic Direction
- **Visual tone**: Refroid-style layout in Garvata's brand. Navy (`navy` #071827) hero cards and feature panels, white/gray-50 content sections, hairline dividers between rows. Real product renders and photos, not stock or abstract art.
- **Color palette**: Primary cyan-teal (`primary` #0e7490) for CTAs and key data on light backgrounds; `cyan-400` for accents on navy. Gray-900 headings, gray-600 body. Amber (`accent` #b45309) for secondary highlights. Emerald for success/check indicators.
- **Typography**: DM Sans (body via `font-sans`), Outfit (headings via `font-serif`), JetBrains Mono (stats, eyebrows and data via `font-mono`).
- **Signature patterns**: two-tone headings (second line in brand colour) via `SectionHeading`; split section headers (heading left, copy right); pill CTAs with an arrow chip via `PillLink`; floating rounded navy nav; rounded cards (`rounded-2xl` to `rounded-[1.75rem]`); rounded navy footer card.
- **Theme**: Light page with navy feature surfaces. Dark mode supported via CSS variables.
- **Anti-references**: No glassmorphism, no backdrop-blur, no gradient or glow effects, no icon-in-colored-circle patterns, no hover-scale animations, no staggered fade-ins, no dot-pattern overlays.

### Design Principles
1. **Clarity over cleverness** — Every section communicates value in seconds. Specific claims ("60% energy savings") over adjectives ("advanced technology"), and only claims we can back.
2. **Restrained confidence** — Primary color on CTAs and key stats only. White space signals maturity.
3. **Data speaks** — Stats use font-mono. The AHU comparison table is the strongest proof element — keep it clean and prominent.
4. **Varied layouts** — Each section uses a different structure: stat cards, semantic table, numbered flow, architecture diagram, product rows, image grid.
5. **Accessible by default** — WCAG AA contrast ratios, keyboard navigation, reduced-motion support, semantic HTML, no user-scalable=no. Check every page at 390px for horizontal overflow.
