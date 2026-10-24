# The Suncity, in moments

Implemented in the existing Next.js project on `codex/cinematic-experience`. No production deployment or remote push is included in this iteration.

## Experience and creative direction

The opening is now one photographic field: actual reception, corridor and sculptural sun photographs, oversized Bodoni Moda typography, warm ivory lettering and a carefully shaded espresso background. Limestone, clay and bronze continue through the site. Mobile compositions use their own focal points, type scale, spacing and controls.

The hero dissolves every 6.5 seconds, with a restrained photographic drift and thin animated progress lines. The first photograph loads eagerly at high priority. An adjacent photograph is mounted after the current image decodes; a requested image must decode before becoming current. No blank slide is inserted while loading. Previous/next, progress selectors, keyboard arrows, touch swipe and explicit pause/play are available. Booking remains accessible in every state.

Autoplay stops after manual navigation, focus inside the hero, opening a gallery, leaving the viewport or a hidden-tab event. Returning to the page does not restart it. Reduced motion disables automatic playback, drift and animated transitions while preserving manual selection. The event player uses the same system, with playback off initially.

Rooms are magazine-like horizontal spreads with a partial next category, category selectors, a category counter, drag/swipe, keyboard controls, facts, detail links and availability actions. They never autoplay. Category hashes on the established rooms URL still select the relevant room. The original Premium photo is only 450×300; it receives a smaller contained composition rather than a fabricated or enlarged replacement.

Room detail pages have an asymmetric principal/secondary image mosaic, selectable previews, a photo counter and category-only fullscreen albums. Single-image categories receive a suitable simpler composition. Practical information, comparison, FAQs and the established SwiftBook handoff remain available.

One dynamically loaded fullscreen viewer serves hero, rooms, venues, hotel photos, the lookbook, About and article opening photos. Yet Another React Lightbox supplies swiping, thumbnail navigation, zoom controls, pinch/drag zoom, counters and an optional user-started slideshow. Aspect ratios are preserved. Its portal isolates the background and locks scrolling; explicit Tab wrapping and trigger focus restoration complete the keyboard behavior. Slideshow playback pauses after interaction or hidden-tab events. Reduced motion removes slideshow playback.

The homepage also includes a scroll-paced sticky photo story, a horizontal architecture lookbook and a full-width banquet interlude. About has an architectural collage; shared page heroes remain split editorial compositions. Selected images reveal as they enter view without changing native scroll behavior. The CSS bronze sun sculpture pauses outside the viewport and in hidden tabs. It uses layered CSS geometry and restrained mouse response, with a static reduced-motion equivalent. No WebGL runtime is necessary.

## Components and source changes

| File | Responsibility |
|---|---|
| `components/CinematicHero.tsx` | Full-height photographic opening and persistent booking action |
| `components/useCinematicPlayer.ts` | Decode gating, adjacent loading, playback lifecycle, swipe and keyboard behavior |
| `components/CinematicControls.tsx` | Shared progress selectors, arrows and pause/play controls |
| `components/RoomShowcase.tsx` | Embla room spreads and category navigation |
| `components/RoomGallery.tsx` | Room mosaics, previews and category albums |
| `components/GalleryProvider.tsx` | Shared viewer requests, lazy loading and focus restoration |
| `components/FullscreenLightbox.tsx` and `.css` | YARL plugins and art-directed fullscreen presentation |
| `components/PhotoButton.tsx` | Reusable optimized, accessible photo trigger |
| `components/PhotoGallery.tsx` | Configurable editorial grids and architectural collages |
| `components/BanquetShowcase.tsx` | Venue photo player and album access |
| `components/StickyVisualStory.tsx` | Scroll-paced image and narrative changes |
| `components/HorizontalLookbook.tsx` | User-controlled architectural photo spreads |
| `components/MotionCoordinator.tsx` | Progressive viewport image reveals |
| `components/useMotionPreference.ts` | Reduced-motion and document-visibility subscriptions |
| `components/useCarouselSelection.ts` | Reactive Embla selection state |
| `components/IntentLink.tsx` | Next.js navigation prefetch on hover/focus, preserving initial image/font bandwidth |
| `components/SolarSculpture.tsx` | Signature artwork visibility lifecycle |
| `components/SiteHeader.tsx` | Transparent hero navigation and scroll transition |
| `components/dialog-focus.ts` | Shared modal Tab containment |
| `components/PageHero.tsx`, `ServiceCard.tsx` | Shared photos open the fullscreen system |
| `components/RoomsIndex.tsx`, `RoomDetail.tsx`, `ServiceDetail.tsx` | Integrate the new photographic layouts |
| `app/page.tsx`, `layout.tsx`, `cinematic.css` | Homepage composition, shared provider and responsive motion/design system |
| `app/about-us/page.tsx` | Architectural collage |
| `app/[year]/[month]/[day]/[slug]/page.tsx` | Fullscreen access to retained article photography |
| `app/news/page.tsx` | Journal photography opens the shared viewer; article text links remain available |
| `content/photography.ts` | Verified photo registry, dimensions, categories, captions, focal points, order, provenance and album configuration |
| `package.json`, `package-lock.json` | Exact compatible Embla 8.6.0 and YARL 3.32.2 dependencies; cinematic QA command |
| `scripts/qa-cinematic.mjs`, `cinematic-interactions.mjs` | Route, responsive, accessibility and interaction evidence |
| `scripts/qa-webkit.mjs` | Desktop and mobile-layout checks in WebKit, including modal keyboard behavior |
| `scripts/qa-navigation-lifecycle.mjs` | Overlay playback and browser Back/Forward checks in both engines |
| `scripts/refresh-cinematic-visuals.mjs` | Final photographic/layout captures after font refinements |
| `scripts/preserve-legacy-media.mjs`, `public/wp-content/uploads/`, `migration/legacy-media-unavailable.json` | Exact legacy image-path preservation and explicit upstream 404 exceptions |
| `scripts/test-enquiries.mjs`, `audit-media.mjs` | Current artifact output directory |

The generated Next.js `AGENTS.md` adjustment is retained as instructed by the framework. Existing globals, content catalogue, booking configuration, canonical domain, redirects, retirement rules, enquiry API and validation remain in place.

## Library and motion choices

- [Embla 8 API](https://www.embla-carousel.com/docs/v8/api/options): stable React-compatible carousel behavior, with no autoplay dependency for the reading-oriented room collection.
- [Yet Another React Lightbox](https://yet-another-react-lightbox.com/documentation): stable React-compatible viewer with Captions, Counter, Thumbnails, Zoom and Slideshow plugins. Its [Next.js guidance](https://yet-another-react-lightbox.com/examples/nextjs) explains that a custom `next/image` renderer conflicts with Zoom; the viewer therefore uses optimized responsive `srcSet` candidates and native image dimensions.
- CSS transitions, Web Animations and IntersectionObserver provide one restrained motion system. No GSAP, Motion, WebGL or competing animation runtime was added.

## Authentic media and content limits

Seventeen verified original property photographs are described in `content/photography.ts`. The media audit separately counts 18 original files including the logo. Sources and category associations were audited in the preceding redesign; this iteration keeps those associations. Generated campaign assets remain archived and do not render on any indexable page.

Higher-resolution Premium photographs, current exterior/arrival photography, additional room bathrooms and authentic restaurant/food photography are still missing. There is no verified property video or 360° tour. Dining remains a deliberately typographic composition with an illustrated plate; it never shows another property's restaurant or generated food as hotel evidence.

Room areas, maximum adults/children, bed dimensions, venue capacities, service inclusions, rates and policy terms have conflicting or incomplete sources. Unverified numerical claims are omitted. Confirm them against `content/content-audit.ts` and [the existing content audit](../redesign/content-and-assets.md). Photo provenance establishes where the image was obtained, not a guarantee of current physical condition or separate copyright clearance.

SwiftBook's property-level URL is unchanged. Verified provider labels are shown for Executive, Premium and Superior; no category IDs or date parameters are guessed. Non-AC directs guests to reservations. WhatsApp remains hidden until verified. Real enquiry delivery still needs an approved `ENQUIRY_WEBHOOK_URL`; without it, the interface reports non-delivery and retains the enquiry in a prepared-email fallback.

## Release and SEO continuity

Keep the established public routes, canonical URLs, sitemap, redirects and intentional 410 retirements. The QA report records their actual local responses. Neither an attractive redesign nor local checks can guarantee Google rankings. After an approved release, verify domain redirects, Search Console indexing, server logs and real-user Core Web Vitals on the public host.

The crawl also exposed 89 legacy WordPress image URLs. All 86 still available from the original host are preserved byte-for-byte under their original public paths (6.74 MB total), protecting image backlinks and older embeds. These are a compatibility archive, separate from the approved photographic albums. Three `hotelsuncity-bed` PNG URLs already return 404 upstream; their exact paths are recorded in `migration/legacy-media-unavailable.json` and need the hotel's WordPress backup to recover. No substitute image is invented. Local HTTP and SHA-256 checks cover every preserved file and confirm the same 404 outcomes for those three missing originals.

The repository is a standard Vercel-compatible Next.js project. Production release requires approval under the latest brief. DNS, the production domain and GitHub have not been changed by this iteration.
