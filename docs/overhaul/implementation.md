# Hotel The Suncity — major visual overhaul

Local implementation, 14 November 2026. Baseline: deployed commit `474203c`. This iteration is prepared for review; it has not been pushed to GitHub or deployed. The public Vercel site and hotel DNS remain unchanged.

## What changed

The homepage now follows a clear hospitality journey: a photographic opening, hotel introduction, room collection, occasions, photographic exhibition, hotel film, services, dining, photo atlas, location, practical FAQs and a final invitation. A slim chapter navigation connects the sections. The shared header, menu, typography, buttons, page openings and gallery grids have been refined across the existing site.

The palette uses warm ivory, pale limestone, deep umber and bronze. Bodoni Moda remains the display face, with more restrained sizing and letter spacing; DM Sans carries practical information. Photography receives more space and clearer framing. Desktop and mobile have separate compositions rather than a uniformly scaled layout.

The three-scene hero retains the tested decode-gated player, automatic 6.5-second dissolves, subtle photographic drift, adjacent-image loading, progress, previous/next, play/pause, keyboard/swipe controls and persistent booking access. It now sits beneath a clear hotel header with a brighter photographic treatment. Manual input, focus, overlays, hidden tabs, off-screen state and reduced motion stop automatic playback. Media-qualified responsive preloads prioritize the correct opening photograph; browser resource checks confirm no duplicate desktop/mobile opening download. The final decorative artwork is a lazy responsive image, avoiding its earlier immediate CSS-background download.

The room collection is rebuilt as large photographic spreads with a practical side panel, category navigation, partial neighbouring slides, Embla snapping, mouse dragging and touch swiping. It does not autoplay. Detail pages have an actual inline Embla photo slider alongside the secondary mosaic, previous/next controls, selectable thumbnails and full-category fullscreen albums. Premium no longer depends on the 450px original.

The new photographic exhibition uses Embla for movement and CSS perspective for a curved, floating appearance. Each plane responds to its distance from the viewport centre. The image can recede subtly while captions keep full contrast. There is no continuous JavaScript rendering loop or WebGL dependency. Reduced motion removes the depth treatment; touch devices receive a gentler depth angle. A physical nine-layer CSS sun relief provides a small pointer-responsive brand motif with visibility and motion-preference handling.

The interactive photo atlas groups Stay, Gather and Explore, changes its main image and supporting views, and opens the complete selected album. The dedicated gallery combines a separate photographic rail, varied editorial grids, category filters, counters, batches of 12 and fullscreen access to all 89 curated selections. Revealing another batch moves keyboard focus to the first new photo.

Occasion discovery now separates Celebrate, Meet and Come Together, with different actual venue photographs and direct links to all relevant hotel services. The existing service pages, banquet players and event enquiry interface remain available.

The recovered 44.93-second hotel film loads only after the visitor chooses Play. Native controls provide playback. The file has no soundtrack; the original music's separate rights were not supplied. It pauses off screen or in a hidden tab and does not restart automatically. The film's original visual stream is preserved without re-encoding.

## Image accounting

| Measure                                                                     |                                 Count |
| --------------------------------------------------------------------------- | ------------------------------------: |
| Image/video files found in the audited local scope                          |                                   533 |
| Binary-unique local files, including templates, icons and delivery variants |                                   455 |
| Owner-designated source photographs                                         | 151 files / 147 exact unique binaries |
| Full-resolution unique source candidates, at least 3000px on the long edge  |                                   139 |
| WordPress media records actually returned                                   |                                   159 |
| Recovered WordPress files                                                   |                                   110 |
| Upstream image originals unavailable                                        |                                    49 |
| Curated photographs exposed before this overhaul                            |                                    37 |
| Additional delivery selections prepared                                     |                                    57 |
| Lower-resolution versions replaced by matched originals                     |                                     5 |
| Curated genuine property photographs exposed after this overhaul            |                                    89 |
| Source contact sheets                                                       |                                    17 |

A binary-unique file is not necessarily a distinct scene or a suitable hotel image. Alternate exposures, resized crops, campaign artwork, templates and icons are counted separately in the inventory. The 89-view collection is the curated set available to guests, not a claim that all 455 binaries show different real hotel scenes. Every audited file has a proposed placement or an exclusion reason in [the complete inventory](../../artifacts/overhaul/media-inventory.json) and [unused-file report](../../artifacts/overhaul/unused-media.json).

The raw folder supplied exact matches for Premium, Superior, the Executive bathroom, the sun emblem and a daytime façade. WordPress yielded the complete Non-AC portrait and additional genuine property views, plus the film. Originals remain in Downloads or the recovered-source archive. Delivered masters are rotated according to EXIF, capped at their native resolution and stripped of metadata; no room or building is invented.

The owner said filename labels may be incorrect. Category mapping therefore follows visual matches to established room-page photographs, not filenames. Other room views stay in the general gallery. The restaurant/train picture and ceremony-decoration picture remain identity-unconfirmed. No pool, spa, gym or unrelated stock photograph is presented as a hotel facility.

## Content recovery and SEO

The old site was recrawled from the 101-URL inventory and followed useful links, producing 116 observed URLs. The page-by-page [content comparison](content-comparison.md) records old substance, current treatment, omissions and actions. It also records two upstream template-page timeouts without pretending their contents were inspected.

The practical additions include guest Wi-Fi, paid airport-transfer enquiries, newspapers and safe-deposit assistance. All 18 destination names from the original guide are restored, grouped into city visits, coastal excursions and further travel. No distant destination is implied to be next door to the hotel, and no guessed travel times, admissions or hours are published.

All four room categories, six named venue/dining services, booking integration, hotel phone/emails, location, relevant journal subjects and useful established paths remain accessible. Numerical room areas, room totals, occupancies, venue capacities, unapproved reviews, discount claims and conflicting arrival/cancellation rules are explicitly documented for hotel verification.

The established canonical domain, 34 indexable URLs, sitemap, existing redirects and intentional demo-page 410 responses are retained. The broader crawl exposed date archives, old `/new/` pages and a malformed relative contact link. These now permanently redirect to the relevant journal, rooms, about or contact destination. Calendar variants go to the services directory. The old WordPress administrative login is intentionally unavailable on this public Next.js site.

All 86 previously preserved WordPress media files remain byte-identical at their old URLs. Three older URLs were already missing upstream and remain documented. Neither these checks nor the redesign guarantees search rankings; Search Console, logs, domain redirects and real-user performance need review during an approved domain transition.

## Generated artwork and preservation

The built-in `image_gen.imagegen` tool produced two assets:

- Published locally as decorative brand art: `public/images/artwork/solar-study.webp`, from `assets-source/overhaul/solar-study-original.png`. It appears only in the final homepage invitation and is labelled as an interpretation of sunlight / brand artwork. It is absent from every factual property album.
- Review-only exterior edit: `assets-source/overhaul/exterior-retouch-review-only.png`. It was rejected for public use because generative perspective/crop changes could not establish exact architectural preservation. Real exterior photographs remain in the site.

[Generated asset provenance](../../artifacts/overhaul/generated-assets.json) contains both full prompts, input, tool, saved paths and the selection reason. The prompts requested precise preservation for the exterior edit and purely abstract bronze sunlight artwork for the decorative asset. No generated hotel room, facility, building or food is shown as documentary photography.

## Structural references

The design uses general hospitality conventions observed in the supplied references: clear section navigation, photography-led accommodation discovery, separate dining/events narratives, practical amenity/location information and direct reservation access. It uses Suncity's own identity and content rather than copying logos, photographs, marketing claims or source code.

- [The New York EDITION](https://www.editionhotels.com/new-york/) — inspected through the actual browser layout and source structure; reference screenshot retained locally.
- [The St. Regis New York](https://www.marriott.com/en-us/hotels/nycxr-the-st-regis-new-york/overview/) — official page structure/content reviewed. Browser screenshot access returned Access Denied.
- [The London, a Luxury Collection Hotel](https://www.marriott.com/en-us/hotels/nycmx-the-london-a-luxury-collection-hotel-new-york-city/overview/) — official page structure/content reviewed; same browser limitation.

No reference hotel facilities or luxury classifications are transferred to Suncity. [Odisha Tourism's heritage and destination guidance](https://odishatourism.gov.in/en/odisha-walks), [its destination overview](https://odishatourism.gov.in/en/iconic-odisha) and [Satapada information](https://odishatourism.gov.in/en/places/satapada-chilika) support the restored destination descriptions; operational details are left to current official guidance.

## Main files

| Files                                                  | Responsibility                                                     |
| ------------------------------------------------------ | ------------------------------------------------------------------ |
| `components/HomeOverview.tsx`, `app/page.tsx`          | New homepage sequence and practical content                        |
| `app/overhaul.css`                                     | Shared visual system, responsive layouts and new component styling |
| `components/RoomShowcase.tsx`                          | Rebuilt photographic room collection                               |
| `components/RoomGallery.tsx`                           | Inline room swiper, mosaic and thumbnail navigation                |
| `components/PhotoRail.tsx`                             | Reusable draggable exhibition and CSS depth treatment              |
| `components/PropertyAtlas.tsx`                         | Interactive property album navigation                              |
| `components/EventDiscovery.tsx`                        | Occasion-specific photography and service pathways                 |
| `components/PropertyFilm.tsx`                          | Deferred user-activated hotel film                                 |
| `content/photography.ts`, `expanded-photography.json`  | Integrated 89-photo registry and source compatibility              |
| `content/site-content.ts`, `content/content-audit.ts`  | Restored services, destinations, room imagery and fact notes       |
| `app/gallery/page.tsx`, destination/news page openings | Editorial gallery and recovered content presentation               |
| `next.config.ts`                                       | Additional observed legacy-path redirects                          |
| `scripts/overhaul-*`, `scripts/qa-overhaul.mjs`        | Repeatable audits, comparison and browser evidence                 |
| `artifacts/overhaul/review.html`                       | Offline screenshot and asset review                                |

## Verification and remaining limits

See [the QA report](qa-report.md) and machine evidence in `artifacts/overhaul/`. Checks use the actual production build, responsive screenshots, Chrome mouse/touch emulation, WebKit, Axe, route/link/image checks and isolated enquiry fixtures. Browser engines and touch emulation do not substitute for physical iPhone/Android hardware testing.

The booking provider is unchanged. Three categories retain verified SwiftBook labels; Non-AC uses reservations. No unsupported date/category parameter is invented. Real enquiry delivery still requires the approved `ENQUIRY_WEBHOOK_URL`. Local fixture delivery does not establish hotel receipt.

Current restaurant/food imagery, specific ceremony décor identity, room numerical specifications, venue capacities/equipment, some policy terms and physical-property freshness require hotel verification. These limits are recorded rather than filled with fabricated claims. The live site is unchanged until a new deployment is approved.
