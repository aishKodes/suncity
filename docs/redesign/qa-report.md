# Redesign verification and handoff

Completed locally on 24 October 2026, on branch `codex/art-of-arriving`. No push, Vercel deployment, DNS change, production enquiry or payment was performed.

## Implementation delivered

The shared identity, typography, colours, spacing, buttons and navigation have been replaced. The homepage has a new arrival spread, property story, room chapter, event chapter, dining composition, city links and closing invitation. Room collection and detail pages have category-specific photography, a comparison, clearer specifications, practical policies and explicit booking guidance. Events, dining, gallery, story, contact, local pages, policies and journal layouts use the same system with content-specific compositions.

The nine-layer CSS solar sculpture uses perspective, shadows, subtle desktop movement and pointer response. Touch and reduced-motion settings receive static geometry. It represents the brand, not a room or facility. A real-tour URL can be attached to a room later; no 360 experience is claimed to exist now.

## Automated and browser results

| Check | Result |
|---|---|
| Next.js production build | Pass, 16.4.3; 39 generated pages/routes |
| TypeScript | Pass |
| ESLint | Pass |
| `npm audit` | Zero known vulnerabilities at verification time |
| Sitemap routes | 34 / 34 return 200 with title, description, self canonical and one H1 |
| Internal destinations and anchors | 78 / 78 pass |
| Legacy inventory | 101 / 101 intentional outcomes: 30 × 200, 41 × 308, 30 × 410 |
| Retired content | 410 responses have `noindex, follow` |
| Layout and image captures | 85 full-page captures: 17 pages × 5 widths; no horizontal overflow or broken images |
| Accessibility | No Axe WCAG A/AA violations in 34 scans: 17 pages at 1440px and 390px |
| Browser errors | No unexpected console or page errors in tested flows |
| Browser/API interaction checks | 14 / 14 pass |
| Local delivery fixture checks | 6 / 6 pass; receiver and test app owned locally |

The interaction checks cover menu focus wrapping and Escape restoration, menu routing, photo filters, fullscreen galleries, arrow keys, touch swipe, room booking URLs, omission of unverified WhatsApp links, visible delivery errors, retained email fallback, past-date rejection, reduced motion, required-field validation, honeypot and submission timing.

The separate fixture verifies a venue payload, correct contact payload identification, success responses, 502 on receiver failure, no forwarding after validation failure, and successful browser form messages/reset. These tests demonstrate the integration code; they do **not** verify receipt by hotel staff. The approved `ENQUIRY_WEBHOOK_URL` is still required for live delivery.

Raw results: `artifacts/redesign/qa-report.json`, `enquiry-fixture-report.json`, `booking-provider-check.json`, and `media-audit.json`.

The separate `source-integrity-report.json` verifies all 34 pages have parseable JSON-LD and zero rendered campaign/enhanced photographs, including URL-encoded Next.js image requests. This check caught two remaining local-page references, which were replaced before the final passing crawl.

## Measured performance

Lighthouse 13.5 against the local production server with Google Chrome. Mobile uses Lighthouse’s throttled mobile profile; desktop uses its desktop preset. The recorded final runs are the evidence, rather than assumed scores.

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 95 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| First contentful paint | 0.8 s | 0.2 s |
| Largest contentful paint | 2.9 s | 0.6 s |
| Cumulative layout shift | 0 | 0 |
| Total blocking time | 0 ms | 0 ms |

Mobile LCP remains above the requested 2.5-second target in this lab profile. Responsive modern images, eager discovery of the hero, high fetch priority and stable frames are implemented; performance should be measured again on the approved host/CDN and with field data. TBT is a lab measure, not a substitute for real-user INP. No claim is made that field Core Web Vitals or search rankings are guaranteed.

Reports: `artifacts/redesign/lighthouse-mobile.report.html` and `lighthouse-desktop.report.html`, with JSON alongside them. Reports directly in `artifacts/` belong to the previous design.

## Visual review and refinements

Captures cover the homepage, room collection, all four room details, service collection, banquet, mandap, conference, dining, gallery, About, city, contact, cancellation policy and journal at **1440, 1920, 768, 390 and 375px**. Full-page images are in `artifacts/redesign/screenshots/`; the opening images and review contact sheets provide quicker comparisons.

Three additional 390px captures verify the changed Patrapada and family landing pages and a retained dated article. These also have no broken images or horizontal overflow. `artifacts/redesign/review.html` is a local screenshot index with width switching and links to the evidence.

The screenshots were inspected for composition as well as rendering. Refinements included moving the mobile solar object clear of the headline, correcting a joined room-title word, reducing mobile dining type to avoid an isolated word, deepening secondary copy for contrast on sand, retaining a modest frame for the low-resolution Premium photo, and checking the category-specific room crops. Native dialog behaviour was strengthened with explicit focus wrapping after keyboard testing found a browser-control edge case. The final gallery swipe and modal tests pass.

The property’s photography remains the main visual limit: the Premium and some alternate views are small; no new verified restaurant, wedding ceremony, food, video or panoramic assets were supplied. Generated campaign photographs were removed from the rendered pages, rather than used to imply rooms or facilities that cannot be verified.

## Information still needed

See `docs/redesign/content-and-assets.md` and `content/content-audit.ts` for the full VERIFIED / CONFLICTING / MISSING inventory. The key external items are verified room areas/occupancies/bedding, current policies, venue capacities and inclusions, fresh Premium/bathroom/restaurant photos, a confirmed WhatsApp account and the approved enquiry endpoint. The interfaces omit unsupported claims and provide reservations contacts.

## Local preview and repeatable checks

```bash
npm ci
npm run dev -- --port 3001
```

Then open `http://localhost:3001/`. For a production preview, run `npm run build` followed by `npm start -- --port 3001`.

With the production server running, `npm run qa:redesign` recreates the route, screenshot and accessibility evidence. `npm run qa:enquiries` starts its own isolated app and receiver. Both default to installed Google Chrome. The README records browser alternatives and environment options.

The current brief explicitly reserves production deployment for approval. The repository and all local review artifacts are ready for that review; the missing business facts are not silently substituted.
