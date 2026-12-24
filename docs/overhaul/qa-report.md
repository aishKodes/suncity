# Browser verification and performance

14 November 2026. Tested the local Next.js production build at `http://localhost:3001`, based on deployed commit `474203c`. This overhaul has not been pushed or deployed. The public site and hotel DNS are unchanged.

## Result

The final checks pass: 34 indexable pages, 77 internal destinations, 101 baseline legacy URL outcomes, 11 additional legacy redirects, 89 curated photo files, 17 interaction scenarios, 14 supplemental checks and six isolated enquiry tests. The completed responsive sweep covers 17 pages at five widths (85 cases); final affected-page captures replace earlier versions. No horizontal overflow, broken displayed images, browser runtime errors or outstanding automated WCAG A/AA findings were observed in the final evidence.

The first sweep found three caption-contrast issues in the photographic rail. Applying opacity to the photograph instead of the entire plane fixed them. Affected pages were checked again. The original report remains available rather than being rewritten to hide those findings.

Final `npm run lint`, `npm run typecheck`, `npm run build` and `git diff --check` all pass. The production build generates all 39 framework pages/routes successfully. The temporary QA server was stopped after verification; the offline review remains available without it. To interact with the implementation locally, run `npm start -- --port 3001` from the repository after the completed production build.

- [Consolidated verification evidence](../../artifacts/overhaul/verification-summary.json)
- [Initial 85-case sweep](../../artifacts/overhaul/qa-report.json)
- [Final affected-page sweep and 17 interactions](../../artifacts/overhaul/qa-final.json)
- [Final homepage resource and layout checks](../../artifacts/overhaul/final-home-checks.json)
- [Additional redirects, native pinch, sculpture and offline review](../../artifacts/overhaul/supplemental-checks.json)
- [Isolated enquiry delivery fixtures](../../artifacts/cinematic/enquiry-fixture-report.json)
- [Legacy image preservation](../../artifacts/cinematic/legacy-media-report.json)

## Visual and interaction coverage

Actual Chrome screenshots cover home, rooms, all four room categories, services, banquets, weddings, conferences, dining, gallery, about, destinations, contact, cancellation and journal pages at 1440, 1920, 768, 390 and 375px. Axe checks cover all 17 pages at desktop and mobile widths: 34 cases after replacing corrected results. The offline review includes 116 website screenshots and 17 source contact sheets.

The tested interactions include automatic hero progression, persistent manual pause, three slide compositions, keyboard controls, real mouse dragging, native touch swipes, room-category selection, inline room galleries, thumbnails, category-only fullscreen albums, focus containment/restoration, browser-back dismissal, lightbox slideshow, zoom and native two-finger pinch. The seven-photo Executive album and complete 89-photo gallery were checked explicitly.

The depth exhibition, occasion discovery, complete category photo atlas, gallery filters, 12-photo batch loading and keyboard focus after loading were exercised. Reduced motion disables automatic hero motion and photographic depth. The nine-layer sun relief responds to the pointer and becomes static with reduced motion. A separate WebKit mobile scenario checks the gallery, zoom, menu and room carousel. The short 375×667 opening keeps booking and controls available.

The property film makes no MP4 request before Play. Activation loads the genuine 44.93-second film with native playback controls. Final resource checks at all five widths confirm that neither the film nor the final decorative artwork is downloaded on initial arrival, and that only the matching responsive opening photograph downloads, without a duplicate desktop/mobile request.

The baseline legacy outcomes remain 30 retained pages, 41 permanent redirects and 30 intentional 410/noindex demo retirements. All 86 previously available legacy image URLs retain their exact original bytes. Three known upstream-missing image URLs remain documented. Additional date, `/new/`, malformed contact and calendar paths redirect to useful destinations.

## Measured performance

Lighthouse 13.5.0, local production server, separate quiet mobile and desktop runs. Mobile uses Lighthouse's default simulated mobile throttling; desktop uses its desktop preset. These are lab samples, not public field data.

| Measurement                |        Mobile |       Desktop |
| -------------------------- | ------------: | ------------: |
| Performance                |            92 |           100 |
| Accessibility              |           100 |           100 |
| Best practices             |           100 |           100 |
| SEO                        |           100 |           100 |
| First contentful paint     |         1.07s |         0.29s |
| Largest contentful paint   |         3.33s |         0.70s |
| Total blocking time        |         2.5ms |           0ms |
| Cumulative layout shift    |             0 |             0 |
| Transferred page resources | 455,367 bytes | 617,082 bytes |

- [Final mobile Lighthouse report](../../artifacts/overhaul/lighthouse-mobile-final.report.html)
- [Final desktop Lighthouse report](../../artifacts/overhaul/lighthouse-desktop-final.report.html)

The earlier CSS background downloaded about 224KB of decorative artwork immediately. Converting it to a lazy responsive image reduced measured mobile transfer from about 680KB to 455KB. Media-qualified opening-image preloads select the proper mobile or desktop source. Mobile LCP improved from the initial 3.54 seconds to 3.33 seconds, but **the earlier 2.5-second mobile target remains unmet**. It should be checked again on the approved Vercel deployment and through real-user measurements; a Lighthouse score does not establish actual guest performance or search rankings.

## Screenshots and review

Open [the offline review](../../artifacts/overhaul/review.html) to switch page, width and hero/gallery state, inspect every curated photo and open contact sheets. It works without the Next.js server.

- [Desktop opening](../../artifacts/overhaul/screenshots/opening-1440.jpg)
- [Mobile opening](../../artifacts/overhaul/screenshots/opening-390.jpg)
- [Complete desktop homepage](../../artifacts/overhaul/screenshots/home-1440.jpg)
- [Complete mobile homepage](../../artifacts/overhaul/screenshots/home-390.jpg)
- [Executive room](../../artifacts/overhaul/screenshots/executive-1440.jpg)
- [Complete gallery page](../../artifacts/overhaul/screenshots/gallery-1440.jpg)
- [Native pinch zoom](../../artifacts/overhaul/screenshots/pinch-zoom-390.jpg)

## Limits

Physical iPhone and Android hardware was not available. Automated accessibility checks cannot establish complete accessibility conformance. Two original-site template pages timed out; their contents are not claimed as inspected. The browser could inspect EDITION, while Marriott reference screenshots returned Access Denied; available official page structure was still reviewed.

SwiftBook remains the existing provider, with verified category labels and a reservations pathway for Non-AC. No provider IDs or date parameters are invented. The six enquiry tests used an isolated local HTTP receiver; actual hotel receipt still requires an approved `ENQUIRY_WEBHOOK_URL` and a real delivery check.

Current restaurant/food imagery, ceremony-decoration identity, room numerical specifications, venue capacities/equipment, some policies and present-day physical condition remain hotel-verification items. [The content comparison](content-comparison.md), [media audit](media-audit.md), and [implementation report](implementation.md) record those gaps and generated-asset provenance.
