# SKYLOFTS at MGM Grand

A complete, production-ready **proposed commercial website** for SKYLOFTS at MGM Grand — the
five-star loft hotel occupying the top two floors of MGM Grand on the Las Vegas Strip.

Designed and engineered by **KERIFEM DIGITAL VENTURES** as a private design concept.

**Live:** <https://skylofts-at-mgm-grand.vercel.app> · **Source:** <https://github.com/FEMZYKENTLTD/Skylofts-at-MGM-Grand>

> **Concept notice.** This is an independent design and engineering concept for presentation
> purposes. It is not operated by, endorsed by, or affiliated with MGM Resorts International.
> Bookings and enquiries are routed to the property's published channels.

---

## 1. Verified business identity

Established in Phase 1 from the supplied Google Maps listing
(`https://maps.app.goo.gl/LDkL4mmQMNNcN5BK9`) and the property's own official pages.

| Fact | Value | Source |
| --- | --- | --- |
| Business name | SKYLOFTS at MGM Grand | Google listing |
| Category | 5-star hotel | Google listing |
| Address | 3799 South Las Vegas Boulevard, Las Vegas, NV 89109 | Google listing |
| Plus code | 4R2H+RV Las Vegas, Nevada | Google listing |
| Rating | 4.6 / 5 from 559 Google reviews | Google listing |
| Reservations | (877) 646-5638 | Google listing |
| Concierge | (702) 891-3832 · toll free (877) 711-7117 · fax (702) 891-3822 | Official site |
| Email | skyloftsinquiries@lv.mgmgrand.com · Skyloftsconcierge@lv.mgmgrand.com | Official site |
| Check-in / out | 3:00 PM / 11:00 AM | Google listing |
| Position | Top two floors of MGM Grand, across from New York-New York | Google listing |
| Recognition | Forbes Five-Star Award (2022) · Sharecare VERIFIED™ with Forbes Travel Guide | Official site |

**Residences** (verified from the official loft pages):

| Loft | Size | Bedding | Sleeps |
| --- | --- | --- | --- |
| One Bedroom | 1,400 sq ft | 1 king | 3 |
| Two Bedroom | 3,000 sq ft | 1 king + 2 queens | 7 |
| Three Bedroom | 6,000 sq ft | 2 kings + 2 queens | 9 |

Everything omitted, and why, is listed on the in-site **Sources & Credits** page
(`/credits`) and in `src/content/credits.ts` — including rates, founding dates, staff names
and any review text.

## 2. What the site does

An 11-route information architecture built around the guest journey from inspiration to
enquiry:

| Route | Purpose |
| --- | --- |
| `/` | Editorial homepage: hero, introduction, loft preview, service band, location, recognition, closing CTA |
| `/lofts` | All three residences with narrative sections and a side-by-side comparison table |
| `/lofts/one-bedroom` | Residence detail: galleries, amenity groups, booking hand-off |
| `/lofts/two-bedroom` | Residence detail |
| `/lofts/three-bedroom` | Residence detail |
| `/stay` | The service model, concierge arc, full amenity list, resort-fee inclusions, house notes |
| `/beyond` | MGM Grand dining, nightlife, entertainment and amenities, neighbourhood context |
| `/gallery` | Filterable photography with a keyboard-accessible lightbox |
| `/arrival` | Live map, verified phone/email/fax directory, directions, arrival notes |
| `/enquire` | Disclosed frontend-only enquiry composer (see below) |
| `/credits` | Full source ledger, omissions, photography note and concept notice |
| `*` | Styled 404 |

### The enquiry workflow (frontend-only, and honest about it)

There is no backend, database, form endpoint or third-party form service. The `/enquire` page:

1. validates the fields in the browser,
2. composes a fully formatted email addressed to the property's **published** enquiry address
   (`skyloftsinquiries@lv.mgmgrand.com`),
3. opens the visitor's own mail client via `mailto:`, or copies the composed text to the
   clipboard if they prefer,
4. states plainly on the page that nothing is sent, stored or received until the visitor
   sends it themselves.

No success state is ever claimed without confirmation.

### Booking hand-off

This site cannot check inventory, so every booking action links to the property's official
booking engine (One and Two Bedroom) or its Three Bedroom reservation page, always in a new
tab and always labelled as an external official link.

## 3. Design system

An independent visual identity ("above the Strip"): dusk-violet ink, warm limestone ivory,
champagne brass and a single oxblood accent. Deliberately **no** purple gradient hero, no
glassmorphism, no decorative filler.

| Token | Value |
| --- | --- |
| Display type | Bodoni Moda (self-hosted variable, `@fontsource-variable`) |
| Text type | Instrument Sans (self-hosted variable) |
| Ink | `#0b0a10` → `#c2bdcc` (8-step ramp) |
| Limestone | `#fbf8f3` → `#c5b7a0` |
| Champagne | `#f0e2c4` → `#9d7541` |
| Oxblood | `#8c2f33` |

All tokens live in `src/index.css` under Tailwind v4's `@theme`, with component classes for
type scale, buttons, cards, forms and reveal animation. Motion respects
`prefers-reduced-motion` throughout.

## 4. Stack

- **React 19 + TypeScript** (strict, `noUncheckedIndexedAccess`)
- **Vite 7** with route-level code splitting and vendor chunking
- **Tailwind CSS 4** via `@tailwindcss/vite`
- **Motion** for entrance and lightbox animation
- **Lucide** icons
- **React Router 7** (BrowserRouter; prerendered files make deep links work on static hosts)

No backend, database, auth, paid API or fictional transaction processing. Content is local
and typed in `src/content/*`.

## 5. Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck → bundle → prerender → sitemap/robots/icons/OG card
npm run preview    # Vite preview of dist
npm run serve      # dependency-free static server for dist (port 4173)
```

Node 22 is required (see `.nvmrc`). `npm run build` uses ImageMagick to compose the social
share card; if ImageMagick is absent, the build logs a warning and continues (the card is
sourced from the repository copy).

### Quality gates

```bash
npm run lint       # ESLint 9 flat config, zero warnings
npm run typecheck  # tsc project references
npm run build      # production build
npm run verify     # route, asset and link verification against dist/
npm run smoke      # HTTP smoke test of every route + SEO artefact (needs `npm run serve`)
npm run audit      # renders every route in JSDOM and asserts semantics a11y
```

`npm run audit` builds an IIFE test bundle from the same source (`vite.audit.config.ts`,
output in `.audit/`, git-ignored) so the real components execute in JSDOM. It checks:

- every route renders a non-empty `<main>` with exactly one `<h1>`
- no console errors during render
- every internal link resolves to a declared route
- every image has `alt` and intrinsic `width`/`height` (no layout shift)
- every external link has `target="_blank"` + `rel="noreferrer noopener"`
- all `tel:`/`mailto:` links are well formed
- every button is typed
- the enquiry form blocks empty submission with a visible validation message

## 6. Deployment

### Vercel (primary — deployed)

`vercel.json` is included. The project is linked to this repository's `main` branch; pushes
to `main` deploy to production automatically.

- Production URL: <https://skylofts-at-mgm-grand.vercel.app>
- Project: `kerifem/skylofts-at-mgm-grand`
- Node 22+ inferred from `.nvmrc`; build `npm run build`, output `dist`

### GitHub Pages

`.github/workflows/deploy.yml` builds with `VITE_BASE=/Skylofts-at-MGM-Grand/`, runs
`verify` and `audit`, and publishes `dist` via the Pages action. Enable
**Settings → Pages → Source: GitHub Actions** once.

### Netlify (alternative)

`netlify.toml` is included: build `npm run build`, publish `dist`, SPA fallback, immutable
asset caching and security headers.

## 7. Project structure

```
├── .github/workflows/deploy.yml   GitHub Pages pipeline
├── index.html                     App shell + noscript fallback
├── netlify.toml · vercel.json     Deployment configuration
├── public/                        favicons, WebP/JPEG imagery, webmanifest, OG card
├── scripts/
│   ├── generate-static.mjs        Per-route prerender, sitemap, robots, icons, OG
│   ├── verify-links.mjs           Route/asset/link ledger check
│   ├── smoke.mjs                  HTTP sweep of routes and SEO artefacts
│   ├── audit.mjs                  JSDOM render + semantic audit
│   ├── serve.mjs                  Dependency-free static server
│   └── lib/png.mjs                PNG encoder for the brand favicon
└── src/
    ├── content/                   Typed, sourced business content (single source of truth)
    ├── components/                Layout, UI primitives, home sections, lightbox
    ├── pages/                     One file per route
    └── lib/                       Document metadata, scroll reveal
```

## 8. Content integrity rules

1. Every fact in `src/content` maps to an entry in `src/content/credits.ts`.
2. Nothing about rates, staff, founding dates, certifications or availability is invented.
3. Outbound links are restricted to the property's official domains, Google Maps and
   OpenStreetMap; `scripts/verify-links.mjs` enforces the host allow-list.
4. Photography is of the actual property; full provenance is on `/credits`.

## 9. Known limitations

- **No browser screenshots in the build environment.** Chromium could not be installed
  here (missing NSS system libraries, binary downloads blocked). Rendering was validated via
  the JSDOM audit, HTTP smoke test, asset verification and a live server, not by pixel
  comparison. A human pass on real devices before the client presentation is recommended.
- **Photography is sourced from public property and editorial coverage** rather than an MGM
  press kit or commissioned shoot. Image ownership remains with the respective owners; see
  `/credits`.
- **No live availability or rates.** By design — the site is frontend-only.
- **The map uses OpenStreetMap's embed**, which needs no API key or account. Swap for Google
  Maps Embed if a key becomes available.
- Aggregate ratings are a snapshot taken at build time and will drift.

## 10. Handover

- Repository: `https://github.com/FEMZYKENTLTD/Skylofts-at-MGM-Grand`
- Live site: `https://skylofts-at-mgm-grand.vercel.app`
- Canonical base URL: `siteUrl` in `src/content/routes.json` (override per target with
  `VITE_SITE_URL`, as `npm run build:pages` does)
- Content edits: `src/content/site.ts`, `lofts.ts`, `stay.ts`, `beyond.ts`, `gallery.ts`
- Copy/metadata edits: `src/content/routes.json` (titles, descriptions, canonical base URL)
- Brand tokens: `src/index.css` (`@theme` block); favicon: `public/favicon.svg`
- To launch commercially: replace the concept notice in `src/content/site.ts`, confirm
  photography licensing, and connect a real enquiry endpoint if a form is preferred over
  `mailto:`.
