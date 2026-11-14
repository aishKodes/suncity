# Owner photography update — 14 November 2026

This continues the deployed cinematic experience in the existing Next.js project. It replaces limited source imagery with curated owner-supplied photographs, expands the albums and preserves the established routes, booking handoffs and migration rules. The previous implementation and QA reports describe the base redesign; this report describes the photography update.

## Photography and composition

137 candidate hotel image files were found in the owner-designated Downloads folder, totalling about 1.69 GB. All were inspected through six contact sheets. Thirty distinct views were selected; alternate takes and unreliable labelled exports were left in Downloads. No unrelated downloads were imported.

The delivered collection contains 37 photographs: 30 newly imported views and seven retained legacy images. Reception, lounge, architecture, exterior, Executive room and event photography now have much sharper source material. The first hero scene uses a carefully selected reception view; the second introduces a matched Executive room; the third presents the genuine banquet arrangement. The existing automatic dissolves, motion preferences, controls and booking action are preserved.

Three separate 1200×1600 portrait crops serve the mobile hero through responsive `<picture>` sources. Desktop photographs retain their wider composition. The browser selects the correct source before downloading the image. Short mobile viewports receive a more compact heading and controls composition.

The Executive detail gallery now contains five views, including its established bathroom photograph. Banquet has six gallery views, conference has three, and the architectural lookbook has six. About uses a four-photo architectural collage. Page openings, social previews and related editorial photos use the corresponding improved sources.

The gallery exposes 37 images through category filters, photo counts and batches of 12. A fullscreen album includes the full selected category. Revealing another batch focuses the first new photo, so keyboard users retain their place. Thumbnail strips on room pages scroll without widening the page.

## Category accuracy

The owner explicitly said the file labels may be incorrect. Consequently, neither `SUPERIOR ROOM.JPEG` nor the conflicting Executive-labelled exports establish category identity.

DSC_2397 visually matches the established Executive main photograph: the daisy artwork, bed, window and writing desk are the same. Its matching room views are used together. Other new room photos and the new bathroom image remain in the general Rooms gallery, with neutral captions and no category attribution. They do not appear on any of the four room detail pages.

The Premium, Superior and Non-AC pages retain their established category sources until the hotel confirms replacement identities. Premium remains limited by its 450×300 photograph. Venue photographs show actual photographed arrangements; they do not establish capacities, packages or that every named service uses a separate hall. Current restaurant/food photography, menu and service hours remain unavailable.

## Delivery and provenance

The import produces 30 web masters up to 2560 pixels on the long edge, plus three mobile crops: about 13.91 MB in total. Next.js serves smaller responsive AVIF/WebP variants. Fullscreen viewing retains the correct dimensions and aspect ratios. No image is upscaled, staged or generated. EXIF and GPS metadata are stripped from delivered copies; Downloads originals remain untouched. Camera/file dates do not establish current physical condition.

`artifacts/photography/source-audit.json` records the source filename, dimensions, SHA-256, selection status, attribution and output hashes for all 137 candidates. Six source contact sheets are retained alongside the visual review. The earlier public image URLs remain available, including all 86 preserved WordPress uploads.

## Source changes

| Files | Purpose |
|---|---|
| `content/photography-selection.json` | Explicit curated selection and attribution notes |
| `scripts/import-hotel-photography.mjs` | Repeatable optimization, rotation, mobile cropping, metadata stripping and provenance audit |
| `content/property-photography.json`, `public/images/property/` | Generated delivery metadata and 33 image files |
| `content/photography.ts` | Current albums with legacy-reference compatibility |
| `content/site-content.ts` | Matched room views and expanded event albums |
| `components/CinematicHero.tsx`, `app/cinematic.css` | Mobile picture sources, short-screen composition and responsive thumbnail strips |
| `components/GalleryExplorer.tsx`, `PhotoGallery.tsx` | Full collection, filtering, progressive rendering and keyboard focus after expansion |
| `components/StickyVisualStory.tsx`, `app/about-us/page.tsx` | Lounge story and architectural collage |
| Page metadata and photographic page openings | Improved images with the established URLs and canonical domain |
| `scripts/qa-photography.mjs`, `refresh-photography-visuals.mjs` | Delivery, attribution, responsive source and final visual checks |
| Existing cinematic/WebKit QA scripts | Updated album sizes and independently selectable evidence directories |

The existing carousel, viewer, enquiry and booking components are reused. No dependency or animation engine is added.

## Verification evidence

See `artifacts/photography/verification-summary.json` for final check results and measured performance, and `artifacts/photography/review.html` for screenshots at 375, 390, 768, 1440 and 1920 pixels. The initial visual sweep covers 85 page/viewport combinations. Final refined compositions and all three hero states are captured separately. Chrome touch emulation and WebKit checks are browser-engine evidence, not a claim of physical iPhone/Android device testing.

The first interaction run encountered a test selector that assumed the complete thumbnail album was mounted. The library virtualizes thumbnails around the current image; the selector was corrected to navigate through visible thumbnails. A separate photo check was corrected to decode only URL slashes rather than an entire HTML document. Final results supersede those test-harness failures.

SEO checks retain 34 indexable pages, 74 internal destinations and all 101 legacy outcomes. The compatibility image check covers 86 byte-identical delivered images plus the three already-missing upstream images. Google rankings and public-domain real-user performance require monitoring after domain transition.

Final checks passed: 25 interaction cases, seven WebKit cases, 33 delivered image hashes, four additional accessibility views, 25 refined page captures and ten event-control layout cases. There are 117 website screenshots, plus six source contact sheets. No runtime errors or WCAG AA violations were observed in these checks.

| Lighthouse 13.5 / local production build | Mobile, final run | Desktop |
|---|---:|---:|
| Performance | 94 | 100 |
| Accessibility / best practices / SEO | 100 / 100 / 100 | 100 / 100 / 100 |
| LCP | 3.06 seconds | 0.67 seconds |
| CLS | 0 | 0 |
| Total blocking time | 2.5 ms | 0 ms |

The two mobile runs measured 3.06–3.25 seconds LCP and scores of 94 and 93. The requested sub-2.5-second LCP target is not met in the throttled mobile lab test. These measurements do not establish production real-user INP or Core Web Vitals. The result is recorded without substituting the earlier redesign's faster scores.

The enquiry API remains unchanged. Real hotel delivery still requires an approved `ENQUIRY_WEBHOOK_URL`; the existing visible error and prepared-email fallback remain available. SwiftBook remains the same property-level handoff, with category and rate selection on the provider.

Deployment uses the existing `aishKodes/suncity` GitHub repository and Vercel project under the earlier explicit push/deploy authorization. The public review URL is `https://suncity-psi.vercel.app/`. The hotel's domain and DNS are unchanged.
