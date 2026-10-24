# Hotel The Suncity — pre-launch migration report

Updated for the October 2026 cinematic redesign. No production domain, DNS, registrar, email or booking-provider changes have been made. Current visual and functional evidence is in `artifacts/cinematic/` and `docs/cinematic/qa-report.md`; earlier redesign reports are historical. The 86 available legacy WordPress images now also retain their exact public paths. Three already-missing image URLs are listed in `migration/legacy-media-unavailable.json`.

## Executive result

The live-site crawl found **101 legacy URLs**. The rebuilt application gives every one an intentional outcome:

| Outcome | Count | Treatment |
|---|---:|---|
| Preserved/improved pages | 30 | HTTP 200 on the same meaningful legacy URL |
| Consolidated legacy pages | 41 | HTTP 308 permanent redirect to the closest relevant page |
| Unrelated theme/demo content | 30 | HTTP 410 with `noindex, follow` |
| Unplanned 404s in the 101-URL inventory | 0 | None |

The automated local production crawl accepted only 200, permanent redirect and 410 outcomes and reported no unexpected statuses.

## Preserved commercial and content URLs

| Old URL | New URL | Action | Status | Title/H1 intent | Canonical | Risk |
|---|---|---|---:|---|---|---|
| `/` | `/` | Keep + complete rebuild | 200 | Hotel, rooms, events, dining, location | `/` | Low |
| `/rooms/` | `/rooms/` | Keep + improve | 200 | All room categories | `/rooms/` | Low |
| `/booking/suite-room/` | Same | Keep + improve | 200 | Double Executive Room | Same | Low |
| `/booking/double-premium-rooms/` | Same | Keep + improve | 200 | Double Premium Room | Same | Low |
| `/booking/double-superior-rooms/` | Same | Keep + improve | 200 | Double Superior Room | Same | Low |
| `/booking/non-ac-rooms/` | Same | Keep + improve | 200 | Non-AC Room | Same | Low |
| `/our-services/` | Same | Keep + improve | 200 | All hotel and event services | Same | Low |
| `/our-services/marriage-mandap-bhubaneswar/` | Same | Keep + improve | 200 | Marriage Mandap | Same | Low |
| `/our-services/banquet-hall-bhubaneswar/` | Same | Keep + improve | 200 | Banquet Hall | Same | Low |
| `/our-services/conference-hall-bhubaneswar/` | Same | Keep + improve | 200 | Conference Hall | Same | Low |
| `/our-services/party-hall/` | Same | Keep + improve | 200 | Party Hall | Same | Low |
| `/our-services/meeting-rooms/` | Same | Keep + improve | 200 | Meeting Rooms | Same | Low |
| `/our-services/restaurant/` | Same | Keep + improve | 200 | Brothers Dhaba Restaurant | Same | Low |
| `/about-us/` | Same | Keep + improve | 200 | Actual hotel story | Same | Low |
| `/gallery/` | Same | Keep + improve | 200 | Filtered hotel gallery | Same | Low |
| `/contact-us/` | Same | Keep + improve | 200 | Call, email, directions, enquiry | Same | Low |
| `/near-by-tourists-attractions/` | Same | Keep + improve | 200 | Bhubaneswar visitor guide | Same | Low |
| `/news/` | Same | Keep + improve | 200 | The Suncity journal | Same | Low |
| Four existing local-intent pages | Exact legacy URLs | Keep + rewrite | 200 | AIIMS, Khandagiri, Wonderla, SOA | Self | Medium: avoid fixed travel claims |
| Five dated legacy articles | Exact legacy URLs | Keep + rewrite | 200 | Stay, meetings, design, city guide | Self | Low |
| `/privacy-policy/`, `/terms-conditions/`, `/cancellation-policy/` | Same | Keep + clarify | 200 | Policy intent | Self | Review before production |

## Permanent redirect rules

| Old URL or group | Destination | Action | Status | SEO reason | Risk |
|---|---|---|---:|---|---|
| `/booking/`, `/rooms-list-view/`, `/rooms-sidebar-filter/`, `/all-items/` | `/rooms/` | Consolidate | 308 | One authoritative room index | Low |
| `/restaurant/` | `/our-services/restaurant/` | Consolidate | 308 | Exact dining equivalent | Low |
| `/privacy-policys/` | `/privacy-policy/` | Typo correction | 308 | Exact policy equivalent | Low |
| `/weddings-events/` | `/our-services/banquet-hall-bhubaneswar/` | Consolidate | 308 | Closest commercial event page | Low |
| `/dining/` | `/our-services/restaurant/` | Alias | 308 | Exact dining equivalent | Low |
| `/explore-bhubaneswar/` | `/near-by-tourists-attractions/` | Alias | 308 | Existing destination-guide canonical | Low |
| `/events/`, `/events/category/*` | Services/conference page | Consolidate | 308 | Removes unrelated event-plugin shell | Low |
| `/category/*`, `/categories/*`, `/tag/*`, `/author/*` | `/news/` | Consolidate | 308 | Retains journal discovery without thin archives | Low |
| `/ts_amenities/restaurant/` | Restaurant page | Consolidate | 308 | Exact service equivalent | Low |
| Other `/ts_amenities/*` archives | `/our-services/` | Consolidate | 308 | Avoids publishing unverified amenity claims | Medium |
| `/testimonials/`, `/team/` | `/about-us/` | Consolidate | 308 | No unverifiable reviews or staff claims reused | Medium |
| Old checkout/account/confirmation shells | Rooms/contact | Consolidate | 308 | The hotel continues using SwiftBook; obsolete WordPress shells removed | Low |
| `/portfolio-01/` | `/gallery/` | Consolidate | 308 | Closest image-led hotel content | Low |

## Intentionally retired content

The following patterns return **410 Gone** with `x-robots-tag: noindex, follow`:

- `/case/*` — unrelated architecture/insurance demo portfolio.
- `/gva_template/*` — public WordPress theme templates.
- `/event/*` — imported adventure-travel demo events.
- `/category-portfolio/*` — irrelevant demo portfolio taxonomies.

They are not redirected to the homepage because there is no semantically equivalent hotel content; a homepage redirect would risk soft-404 treatment and confuse users.

## New growth content

Four non-thin pages have been added and internally linked:

- `/hotels-in-patrapada-bhubaneswar/`
- `/business-hotel-in-bhubaneswar/`
- `/family-hotel-in-bhubaneswar/`
- `/wedding-venue-in-bhubaneswar/`

They use distinct traveller/event intent, link into rooms and services, include useful FAQs, and deliberately omit unverified distances and amenities.

## Metadata, schema and discovery

- Unique titles, descriptions and canonicals are present on every indexable route.
- Open Graph data is supplied globally and overridden on the principal commercial/detail routes.
- Hotel, HotelRoom, Service/Restaurant, BlogPosting, BreadcrumbList and FAQPage JSON-LD are used only where supported.
- `robots.txt` allows the main site and points to `sitemap.xml`.
- The sitemap contains core pages, all rooms, all services, local-intent pages, journal posts, policies and new growth pages; redirects and 410 URLs are excluded.
- Old category/tag/account/template pages are not allowed to become duplicate indexable surfaces.

## Booking, contact and lead flow

- The original SwiftBook property URL is preserved unchanged.
- The booking strip now offers a transparent handoff to SwiftBook. It contains no date/guest fields whose values would be discarded.
- The live SwiftBook property and its Executive Double, Superior Double and Premium Double labels were verified. The website provides these labels and never invents a category ID. Non-AC availability goes to reservations.
- Call, email and directions are exposed on desktop and mobile. WhatsApp remains hidden pending hotel confirmation.
- Room clicks, booking starts, phone, WhatsApp, directions, room views and venue-enquiry events push to `dataLayer` for future GA4 wiring.
- Forms have client/server validation, a honeypot, timing validation, success and visible failure states.

## Required external launch checks

These are deployment dependencies, not missing frontend work:

1. Set and test `ENQUIRY_WEBHOOK_URL` for real enquiry delivery; without it, forms explicitly report non-delivery and offer a prepared-email/call fallback. Local fixture tests cover success and failure but do not establish real hotel receipt.
2. Confirm the WhatsApp number is authorised for public use before production.
3. Ask the hotel to approve the policy copy and confirm the unresolved facts in `questionable-facts.md`.
4. Add GA4/Search Console identifiers and verify domain ownership in the deployment environment.
5. Take a production backup, apply the redirect/410 rules with the Next.js deployment, and run the 101-URL crawl again on the public domain.
6. Submit the new sitemap in Search Console and monitor coverage, 404s, indexing and commercial landing pages during the first weeks.

## Local quality gates

- Next.js 16.4.3 production build: passing.
- TypeScript: passing.
- ESLint: passing.
- 101-URL migration crawl: 30 × 200, 41 × 308, 30 × 410, 0 unexpected.
- Browser console: no unexpected errors in tested flows.
- Horizontal overflow: none at tested mobile and desktop widths.
- Current measured Lighthouse runs and their limitations are recorded in `docs/redesign/qa-report.md` and `artifacts/redesign/`. Repeat on public staging because network/CDN behaviour will differ.
- `migration/url-map.csv` now records every verified local outcome and destination, with no unresolved placeholder mappings. These local checks do not guarantee search rankings after release.
