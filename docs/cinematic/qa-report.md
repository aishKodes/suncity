# Cinematic redesign — verification and handover

24 October 2026. Local production build, branch `codex/cinematic-experience`. No production deployment, DNS change or remote push.

## Verified result

| Check | Result |
|---|---|
| TypeScript, ESLint, production build, diff whitespace | Passed |
| Dependency audit | 0 vulnerabilities |
| Indexable URLs | 34/34 HTTP 200, one H1, title, description, self canonical, valid JSON-LD |
| Internal destinations and fragments | 74/74 valid |
| Legacy document URLs | 101/101 expected outcomes: 30 retained, 41 permanent redirects, 30 unrelated demo pages intentionally 410/noindex |
| Primary interaction cases | 25/25 passed |
| WebKit desktop/mobile-layout cases | 7/7 passed |
| Back/Forward and navigation-overlay lifecycle | 4/4 passed across Chrome and WebKit |
| Isolated enquiry delivery cases | 6/6 passed using a local receiver |
| Full-page visual sweep | 17 page types × 5 widths; no overflow or broken images |
| Accessibility | 34 page/viewport scans plus the open viewer; 0 automated WCAG A/AA violations |
| Runtime/hydration errors | 0 observed |
| Photo registry | All 17 dimensions match actual originals; no generated campaign photos render on indexable pages |
| Legacy image URLs | 86 preserved byte-for-byte at their original paths; 3 already missing upstream, with unchanged local 404 outcomes |

`artifacts/cinematic/qa-report.json` combines the full visual/accessibility sweep with the final interaction retest. The separate source reports preserve their scopes and timestamps. After the visual sweep, modal keyboard behavior was refined for Safari; Chrome and WebKit checks were repeated. After font and prefetch refinements, all 85 full-page captures and the interaction checks were refreshed. Separate lifecycle checks verify browser Back/Forward and background playback behind navigation overlays.

## Interaction coverage

- Hero starts with its current and adjacent image, advances automatically, and supports progress selection, arrows, keyboard and touch swipe. Captures cover all three scenes at every requested width and a dissolve in progress.
- Pause remains paused; explicit play resumes. Focus, leaving the viewport, hidden-tab lifecycle events and reduced motion stop playback. Changing the OS motion preference back does not restart it automatically.
- Room arrows, category selectors, keyboard movement, desktop dragging and native mobile-emulated swiping select the correct category. The established Superior room fragment still selects its matching spread.
- Room thumbnail selection changes the principal photograph. Executive albums contain only attributable Executive room/bathroom photos. Booking links retain the real SwiftBook property identifier.
- Fullscreen viewer opening, thumbnails, counters, keyboard arrows, Escape, closing, zoom controls, pinch-to-zoom, touch swipe, optional slideshow, hidden-tab pause, focus containment/restoration and body scroll locking were exercised.
- Sticky narrative changes the matching photo; the lookbook and banquet controls navigate correctly. Reduced motion leaves manual controls available and removes automatic slideshow movement.
- Mobile navigation opens, retains focus, closes, returns focus and follows room links. Safari's default button-focus and Tab behavior are handled explicitly.
- A navigation overlay pauses the background photograph player persistently. Browser Back closes an album when its page changes; Forward does not resurrect the old overlay. Normal browser history is preserved.
- Contact/venue validation, past dates, honeypot, submission timing, real local forwarding, successful reset, failed delivery and prepared-email fallback were checked. No enquiry was sent to the hotel.

Hidden-tab lifecycle tests dispatch visibility events in headless browsers. Native touch gestures and pinch were injected through Chrome's device-emulation protocol; WebKit checks cover the engine and mobile viewport. Physical iOS Safari and Android Chrome hardware were not available and still need a release check. No real reservation, payment or cancellation was performed.

## Performance

The saved Lighthouse HTML/JSON reports in `artifacts/cinematic/` contain the latest measurements. Mobile uses the default simulated mobile network and 4× CPU profile; desktop uses Lighthouse's desktop preset. These are local lab results, not field Core Web Vitals or a guarantee for every connection.

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 95 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| First Contentful Paint | 0.9 s | 0.2 s |
| Largest Contentful Paint | 2.9 s | 0.7 s |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 10 ms | 0 ms |

Mobile LCP remains above the requested 2.5-second target in the repeatable local simulated profile. An earlier run scored 99 with 2.1-second LCP, but it did not hold across repeats. Three quiet runs measured 2.84–2.91 seconds, followed by a final-build confirmation at 2.92 seconds. Those slower results are retained and reported. Recheck on the approved public host/CDN and on physical devices; no field Core Web Vitals guarantee is made.

The regular display and body fonts reduce the preloaded Latin font files from about 94 KB to 45 KB. Above-the-fold navigation warms destinations on hover or keyboard focus instead of downloading their routes during first load. The opening headline remains visible while its gentle entrance runs. Fonts are self-hosted by Next.js. The first hero image is eagerly discovered at high priority, responsive AVIF/WebP images reserve stable space, the viewer is loaded on demand, and the signature sun has no WebGL dependency. TBT is a lab responsiveness proxy; real-user INP requires public-host measurements.

## Screenshot review

There are 120 JPEG captures in `artifacts/cinematic/screenshots/`: 85 full pages, five openings, 15 hero states, a dissolve, zoom/reduced-motion viewer states, seven WebKit states, three sticky-story steps and a shorter phone viewport. [Open the local review index](../../artifacts/cinematic/review.html).

The primary widths are 375, 390, 768, 1440 and 1920 pixels. Phone captures use an 844px height, tablet 1024px, and desktop 1000px. A supplemental 390×667 check confirms usable booking access and 44px menu/reserve targets.

Visual refinements include the services grid's intrinsic sizing, contained low-resolution Premium imagery, bottom viewer captions separated from the toolbar, an explicit counter, readable inactive progress numbers, photo-only reveals that leave captions at full contrast, and deliberate mobile type/crops. Separate sticky-story captures show the actual scroll-paced experience; a full-page screenshot cannot express a sticky element moving through its states.

## Content and release limitations

Original resolution remains a limit: Premium has one 450×300 image, some secondary room views are smaller, and principal venue photos are around 1000px wide. Contained compositions preserve the weakest sources; full-bleed and zoom views cannot create detail absent from the originals. New high-resolution venue and room photography would improve large/Retina displays.

Real restaurant/food photography, better Premium images, several category-specific bathrooms, current exterior photography and video/360 media are still missing. No synthetic substitutes are presented as hotel evidence. Exact room areas, permitted adults/children, bed dimensions, venue capacities, service inclusions and policy details still need hotel confirmation. See [the implementation and content record](implementation.md) and `content/content-audit.ts`.

Real form delivery requires an approved `ENQUIRY_WEBHOOK_URL`. Current unconfigured forms clearly report non-delivery and preserve the enquiry for email. WhatsApp remains hidden until verified. SwiftBook is a transparent property-level handoff, with confirmed provider category labels and no guessed date/category parameters.

The 101-document and 89-image inventories cover observed legacy URLs. Three old `hotelsuncity-bed` PNG files already return 404 from the original host and require a WordPress backup to recover. Unknown URLs, query variants and upload files outside the crawl need comparison with Search Console and server exports before release. Public-host redirects, indexing and rankings remain deployment checks; local testing cannot guarantee Google positions.

## Preview and repeat checks

```bash
npm ci
npm run dev -- --port 3001
```

For production verification, use `npm run build` followed by `npm start -- --port 3001`. Then run `npm run qa:cinematic`, `npm run qa:webkit`, `npm run qa:enquiries`, and `QA_BASE_URL=http://localhost:3001 npm run qa:legacy-media`. Install Playwright's matching WebKit build first if needed. Do not point enquiry tests at a real hotel webhook.

The agent-owned preview server is stopped at handover. Screenshots and the review index remain available without it. Production release still requires approval under the current brief.
