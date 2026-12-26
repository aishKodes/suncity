# Hotel The Suncity · Bhubaneswar

The management review is prepared for the Vercel review address and awaits approval. The hotel’s WordPress site and DNS remain separate. Start with the [Vercel review](https://suncity-psi.vercel.app/) or [management checklist and sources](docs/manager-review.md).

The site uses the Next.js App Router, TypeScript, React, Embla and Yet Another React Lightbox. The four categories retain the hotel's existing room URLs. The new tour and guest feedback pages have their own canonical URLs.

## Earlier records

The [previous overhaul](docs/overhaul/implementation.md), [historical comparison](docs/overhaul/content-comparison.md) and [source inventory](docs/overhaul/media-audit.md) describe the earlier photographic selection. The management checklist supersedes their content, media counts and release status.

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

- Warm ivory, forest green and brass, with Bodoni Moda and DM Sans. The OFL notices remain in the repository.
- A full-viewport automatic photographic hero with 6.5-second dissolves, progress, manual controls, swipe, keyboard navigation and persistent lifecycle/reduced-motion pauses.
- Oversized user-controlled room spreads, category-specific mosaics and thumbnail previews, plus a full-width event player.
- A shared lazy-loaded fullscreen viewer with thumbnails, counters, keyboard/swipe, pinch/zoom, optional slideshow, focus containment/restoration and scroll locking.
- A draggable photographic exhibition and photo atlas on the gallery page, plus an illustrated place setting on the dining page.
- Four category-specific room presentations, a comparison table, original photo galleries, room essentials and practical booking information.
- Tailored events, dining and gallery pages, plus redesigned story, contact, local, policy and journal layouts.
- A layered CSS solar sculpture with restrained motion, mouse response and static reduced-motion/touch behavior.
- Native dialog navigation, accessible gallery controls, deliberately composed mobile layouts and sticky booking access.
- The gallery has 59 property photos (including ten current venue photographs) and eight approved guest portraits. The guest album also appears on the homepage and guest reviews page, separate from review excerpts. The tour pages have 11 credited Odisha images, 11 dedicated itineraries and route-specific enquiries.
- Transparent SwiftBook handoffs with verified provider category labels. Non-AC availability goes to reservations.
- Contact and event enquiries support a delivery webhook or guest-sent drafts. Room and sightseeing requests prepare a personalised message for email or WhatsApp.
- Patched Next.js 16.4.6 and compatible dependency security updates.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
npm audit
npm run audit:media
npm run qa:manager
npm run qa:overhaul
npm run qa:webkit
npm run qa:navigation
npm run qa:enquiries
QA_BASE_URL=http://localhost:3001 npm run qa:legacy-media
```

Run `qa:overhaul` while the local production server is running on port 3001, without a real enquiry webhook configured. It checks routes, SEO, legacy outcomes, internal links, five-width screenshots, accessibility, playback, touch gestures, zoom, focus, reduced motion and failure states. `QA_BASE_URL` can point it at another local server. The prior `qa:redesign` script is retained as historical coverage for the former native viewer.

Current browser evidence is written to `artifacts/manager-review/`. `qa:cinematic` and `qa:photography` remain aliases of the current overhaul suite. To skip the already-verified page sweep, set `QA_SKIP_SWEEP=1`; to repeat selected pages, use `QA_SWEEP_NAMES=home,gallery`. Recreate the offline HTML with npm run review:manager after running both current suites. Import only the explicit curated selection with `npm run import:photography -- /absolute/path/to/source`; originals remain untouched. Selection and category attribution live in `content/photography-selection.json`.

Browser tests default to installed Google Chrome. For bundled Chromium, run `npx playwright install chromium`, then use `PLAYWRIGHT_CHANNEL=chromium`.

Install the matching WebKit build with `npx playwright install webkit` before `qa:webkit`. These are browser-engine/emulator checks; real iOS and Android hardware verification remains a release step.

`qa:enquiries` owns an isolated Next.js server on port 3002 and a local HTTP receiver. It verifies actual forwarding, errors, browser success messages and form resets. It never sends an enquiry to the hotel. Set `QA_ENQUIRY_PORT` if that port is in use.

Current reports, slideshow states and 17-page screenshot sets at 1440, 1920, 768, 390 and 375px live under `artifacts/manager-review/`. See [the implementation](docs/overhaul/implementation.md), [QA report](docs/overhaul/qa-report.md) and [screenshot review](artifacts/manager-review/review.html). `artifacts/cinematic/` contains historical screenshots and the retained enquiry/legacy-media fixture reports; `artifacts/redesign/` and reports directly under `artifacts/` belong to previous designs.

## Content and design records

- [Creative direction and design system](docs/redesign/creative-direction.md)
- [Content integrity and missing assets](docs/redesign/content-and-assets.md)
- [Structured fact inventory](content/content-audit.ts)
- [Public room and service catalogue](content/site-content.ts)
- [Structured photographic albums and focal points](content/photography.ts)
- [Earlier media audit](docs/overhaul/media-audit.md)

Unverified room areas, occupancies, amenities, venue capacities, prices and reviews are not invented. Restaurant photography and current menu/hours need hotel confirmation. The review uses the published reservations mobile for WhatsApp. Confirm the account before release.

## SEO continuity

The existing routes, canonical domain, sitemap and redirect/retirement rules remain in place. The 101-URL inventory has intentional outcomes: 30 retained pages, 41 permanent redirects and 30 unrelated demo URLs retired with 410 and noindex. The sitemap contains 47 URLs on the hotel domain.

All 86 available legacy WordPress image files are also retained at their original `/wp-content/uploads/` URLs. Three image URLs were already missing on the old host; see `migration/legacy-media-unavailable.json`. They need a WordPress backup to recover. The compatibility archive does not supply unverified photos to the new page layouts.

Keep `next.config.ts` redirects and `proxy.ts` retirement rules during any later release. No redesign can guarantee Google rankings; public-domain monitoring is still required after an approved migration.

## Future release configuration

Changing the hotel domain requires final hotel approval. The existing Vercel project is a review site. For Vercel, the repository remains a standard Next.js project; no custom build command is needed.

Set `ENQUIRY_WEBHOOK_URL` to the hotel-approved HTTP endpoint for real form delivery. Without it, guests choose a prepared email or WhatsApp draft and send it themselves. Local fixture tests do not verify real hotel receipt.

The default booking provider is SwiftBook. After verifying the hotel’s BookingGenie details, set NEXT_PUBLIC_BOOKINGGENIE_URL to the full property-specific HTTPS link and rebuild. Hotel management confirmed one number for all calls and WhatsApp enquiries in content/hotel-facts.ts. The guest chooses dates and completes payment with the provider. The separate tariff form prepares an enquiry only.

Before release, reconcile the missing hotel facts and media in the content inventory, approve the policy copy, test the actual enquiry receiver, and review the migration report. The production domain and DNS have not been changed.
