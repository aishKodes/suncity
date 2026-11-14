# Hotel The Suncity — The Art of Arriving

A cinematic website for Hotel The Suncity, Patrapada, Bhubaneswar. The architecture remains Next.js App Router, React, TypeScript, Zod and CSS, with Embla and Yet Another React Lightbox for photographic interactions. The existing GitHub/Vercel integration serves the [live review site](https://suncity-psi.vercel.app/); the hotel's domain and DNS remain unchanged.

The November photography update curates 30 owner-supplied views from 137 source files, with three dedicated mobile hero crops and a 37-photo collection. Filename category labels are not trusted. See the [photography update and verification report](docs/cinematic/photography-update.md) and [offline visual review](artifacts/photography/review.html).

## Preview

```bash
npm ci
npm run dev -- --port 3001
```

Open [localhost:3001](http://localhost:3001/).

For the production build used by QA:

```bash
npm run build
npm start -- --port 3001
```

## What changed

- Limestone, espresso and clay design system; Bodoni Moda and DM Sans with retained OFL notices.
- A full-viewport automatic photographic hero with 6.5-second dissolves, progress, manual controls, swipe, keyboard navigation and persistent lifecycle/reduced-motion pauses.
- Oversized user-controlled room spreads, category-specific mosaics and thumbnail previews, plus a full-width event player.
- A shared lazy-loaded fullscreen viewer with thumbnails, counters, keyboard/swipe, pinch/zoom, optional slideshow, focus containment/restoration and scroll locking.
- A sticky photographic story, architectural collage, horizontal lookbook, editorial page openings and dining illustration.
- Four category-specific room presentations, a comparison table, original photo galleries, room essentials and practical booking information.
- Tailored events, dining and gallery pages, plus redesigned story, contact, local, policy and journal layouts.
- A layered CSS solar sculpture with restrained motion, mouse response and static reduced-motion/touch behavior.
- Native dialog navigation, accessible gallery controls, deliberately composed mobile layouts and sticky booking access.
- Recovered Premium and Non-AC photographs from matching hotel pages. Generated campaign media is retained as an archive and is not used on the redesigned pages.
- Transparent SwiftBook handoffs with verified provider category labels. Non-AC availability goes to reservations.
- Validated enquiries with correct contact/venue payload types, success/error states and a prepared-email fallback that retains entered details.
- Patched Next.js 16.4.3 and compatible dependency security updates.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
npm audit
npm run audit:media
npm run qa:photography
npm run qa:cinematic
npm run qa:webkit
npm run qa:navigation
npm run qa:enquiries
QA_BASE_URL=http://localhost:3001 npm run qa:legacy-media
```

Run `qa:cinematic` while the local production server is running on port 3001, without a real enquiry webhook configured. It checks routes, SEO, legacy outcomes, internal links, five-width screenshots, accessibility, playback, touch gestures, zoom, focus, reduced motion and failure states. `QA_BASE_URL` can point it at another local server. The prior `qa:redesign` script is retained as historical coverage for the former native viewer.

To keep a new run separate from historical captures, set `QA_ARTIFACT_DIR=../artifacts/photography/`. WebKit accepts `QA_OUTPUT_PATH=artifacts/photography`. Import only the explicit curated selection with `npm run import:photography -- /absolute/path/to/source`; originals remain untouched. Selection and category attribution live in `content/photography-selection.json`.

Browser tests default to installed Google Chrome. For bundled Chromium, run `npx playwright install chromium`, then use `PLAYWRIGHT_CHANNEL=chromium`.

Install the matching WebKit build with `npx playwright install webkit` before `qa:webkit`. These are browser-engine/emulator checks; real iOS and Android hardware verification remains a release step.

`qa:enquiries` owns an isolated Next.js server on port 3002 and a local HTTP receiver. It verifies actual forwarding, errors, browser success messages and form resets. It never sends an enquiry to the hotel. Set `QA_ENQUIRY_PORT` if that port is in use.

Current reports, slideshow states and 17-page screenshot sets at 1440, 1920, 768, 390 and 375px live under `artifacts/cinematic/`. See [the cinematic implementation](docs/cinematic/implementation.md), [current QA report](docs/cinematic/qa-report.md) and [screenshot review](artifacts/cinematic/review.html). Files under `artifacts/redesign/` and reports directly under `artifacts/` belong to previous designs and are historical.

## Content and design records

- [Creative direction and design system](docs/redesign/creative-direction.md)
- [Content integrity and missing assets](docs/redesign/content-and-assets.md)
- [Structured fact inventory](content/content-audit.ts)
- [Public room and service catalogue](content/site-content.ts)
- [Structured photographic albums and focal points](content/photography.ts)
- [Current media inventory](artifacts/cinematic/media-audit.json)

Unverified room areas, occupancies, amenities, venue capacities, prices and reviews are not invented. Restaurant photography and current menu/hours need hotel confirmation. WhatsApp links remain hidden until the account is verified.

## SEO continuity

The existing routes, canonical domain, sitemap and redirect/retirement rules remain in place. The 101-URL inventory has intentional outcomes: 30 retained pages, 41 permanent redirects and 30 unrelated demo URLs retired with 410 and noindex. The sitemap contains 34 indexable URLs.

All 86 available legacy WordPress image files are also retained at their original `/wp-content/uploads/` URLs. Three image URLs were already missing on the old host; see `migration/legacy-media-unavailable.json`. They need a WordPress backup to recover. The compatibility archive does not supply unverified photos to the new page layouts.

Keep `next.config.ts` redirects and `proxy.ts` retirement rules during any later release. No redesign can guarantee Google rankings; public-domain monitoring is still required after an approved migration.

## Future release configuration

Production deployment requires the owner’s approval under the current brief. For Vercel, the repository remains a standard Next.js project; no custom build command is needed.

Set `ENQUIRY_WEBHOOK_URL` to the hotel-approved HTTP endpoint for real form delivery. Without it, forms explicitly report non-delivery and offer call/email actions. Local fixture tests do not verify real hotel receipt.

The existing SwiftBook property URL is unchanged. Guests choose dates, category and rate plan there. This website does not collect payment-card details, invent provider IDs or silently discard date inputs.

Before release, reconcile the missing hotel facts and media in the content inventory, approve the policy copy, test the actual enquiry receiver, and review the migration report. The production domain and DNS have not been changed.
