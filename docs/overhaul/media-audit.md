# Complete hotel media audit — 14 November 2026

The audit includes every nested image/video file in the project source and public directories, the 137 designated hotel files at the top level of Downloads, all files in `Downloads/suncity-raw`, all 15 separated campaign images in Downloads, and both pages returned by the original hotel's WordPress media API. Unrelated Downloads were not opened or imported. Build caches, dependencies, Git internals and earlier QA screenshots are excluded from the property-media count.

The machine inventory records location, dimensions, orientation, bytes, SHA-256, classification, visual/quality assessment, exact duplicates, baseline display status, intended placement, proposed output, room-category evidence, enhancement recommendation, source and rights limitations for every item. It also records upstream media that cannot be recovered. See `artifacts/overhaul/media-inventory.json` and `artifacts/overhaul/unused-media.json`. To refresh it, run `node scripts/overhaul-media-inventory.mjs` followed by `node scripts/overhaul-final-media-usage.mjs`; the second step records actual final usage and exclusion reasons. Neither command alters originals or application components.

## What was found

| Scope                                                                              |                                                                                                       Count / interpretation |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------: |
| Local media files at this audit snapshot                                           |                                                     533: 531 images and two video files (original plus silent delivery copy) |
| Binary-unique local media                                                          | 455; includes icons, templates, generated artwork and delivery variants, so this is **not** a count of distinct hotel scenes |
| Exact duplicate groups in the local scope                                          |                                                          73; existing paths are retained for provenance or URL compatibility |
| Designated recent hotel source folder                                              |                                                                                        137 files / 135 exact unique binaries |
| Older `suncity-raw` folder                                                         |                                                                                          14 files / 13 exact unique binaries |
| Combined owner-designated photo sources                                            |                                        151 files / 147 exact unique binaries; several are smaller exports or alternate takes |
| Full-resolution source candidates                                                  |                       139 exact unique image files at least 3000px on the long edge, across the two owner source collections |
| Baseline curated photographic registry                                             |                                                    37 photos; 38 website image files including the logo, at commit `474203c` |
| Additional photo selections prepared                                               |                                                                                                                           57 |
| Total delivery selections before replacing lower-resolution equivalents            |                                                                                                                           94 |
| Distinct curated album selections after five restorations replace earlier versions |                                                                                                                           89 |
| WordPress reported media total                                                     |                                                                                                                          174 |
| Unique records actually returned by API pages 1–2                                  |                                                                                           159: 87 on page 1 and 72 on page 2 |
| Recovered WordPress files                                                          |                        110, including the original property film; mixed genuine property, destinations and template material |
| Unavailable remote image records                                                   |                                                          49; originals return errors/404 and no substitute has been invented |

Different exposure takes remain different source files. The inventory does not falsely call every resized export, camera exposure, generated image or WordPress thumbnail a distinct hotel scene. Final browser QA confirms all 89 curated selections are exposed through the public collection, with 25 Rooms, 30 Gatherings and 34 Hotel photographs. There are 96 displayed delivery files when hero variants, film, poster, decorative artwork and logo are included; 80 owner-source files are used through their optimized derivatives.

## Important improvements recovered

The original assumption that Premium photography existed only at 450×300 was incorrect. The old `suncity-raw` folder contains its original 3072×2048 view. It also contains a much better Superior source, the Executive bathroom, the emblem, a daylight exterior, brick-wall branding, reception and several genuinely different event lighting arrangements.

| Metadata ID                                                   | Original                                  | Evidence and intended use                                                                                                                                                                           |
| ------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `premium-restored`                                            | `2R7A5328.jpg`, 3072×2048                 | Exact visual match to the established Premium photograph: same floral artwork, headboard, bedding and composition. Replace the small Premium source.                                                |
| `superior-restored`                                           | `2R7A5249.jpg`, 3072×2048                 | Exact visual match to the established Superior main view: same diagonal view, wardrobe, chair and furnishings. Replace its current main source.                                                     |
| `executive-bathroom-restored`                                 | `2R7A5280.jpg`, 3072×2048                 | Exact match to the established Executive bathroom photo. Keep on Executive only.                                                                                                                    |
| `emblem-restored`                                             | `2R7A5203.jpg`, 3072×2048                 | Actual metal sun emblem photographed with greenery. Use for brand detail/editorial photography.                                                                                                     |
| `exterior-daylight`                                           | `2R7A5584.jpg`, 2048×3072                 | Genuine building, sign and street entrance in daylight. Strong portrait arrival image.                                                                                                              |
| `brand-wall`                                                  | `2R7A5560.jpg`, 3072×2048                 | Actual brick wall and Sun City wordmark; a distinct architectural detail.                                                                                                                           |
| `reception-daylight`                                          | `2R7A5169.jpg`, 3072×2048                 | Daylight reception from behind the desk, unlike the recent evening lounge views.                                                                                                                    |
| `banquet-evening`, `banquet-lighting`, `banquet-perspectives` | `2R7A5486`, `5488`, `5499`, all 3072×2048 | Real theatre seating and coloured venue lighting. No wedding décor or capacity is inferred.                                                                                                         |
| `event-hall-empty`                                            | `2R7A5529.jpg`, 3072×2048                 | Actual empty hall/architecture before seating; show as an event space without a guessed separate hall name.                                                                                         |
| `non-ac-restored`                                             | `non-ac-room.jpg`, 721×1600               | Recovered the original behind the existing `non-ac-room-500x360.jpg` crop. Red wardrobe, bed, table and television are an exact match. Useful portrait secondary; do not stretch to a desktop hero. |

`content/expanded-photography.json` supplies all 57 additions in the existing `HotelPhoto` data shape. `artifacts/overhaul/expanded-photo-evidence.json` records the source/output hashes and room attribution for each. New web masters are in `public/images/property-archive/` (about 26.4 MB total). Source masters remain untouched in Downloads or `assets-source/overhaul-recovered/`.

Four new matched Executive detail/angle images are category-specific. All other uncertain room views remain neutrally captioned general Rooms atlas photographs. The owner explicitly said the filename labels may be incorrect; labels such as `EXECUTIVE ROOM` or `SUPERIOR ROOM` are never sufficient evidence by themselves.

## Original-site recovery

The recovery reads [`/wp-json/wp/v2/media?per_page=100`](https://hotelthesuncity.com/wp-json/wp/v2/media?per_page=100) and page 2. Both responses and the observed total/count mismatch are recorded in `artifacts/overhaul/wp-media-recovery.json`. Media records expose their original `source_url` and any WordPress size variants; full originals were preferred. The Non-AC original was recovered by removing the documented generated-thumbnail suffix from its existing URL, then visually compared with that crop.

Six further genuine views add visual substance missing from the Downloads shoot: the frontal reception, an event table under coloured lighting, a room writing desk, a room portrait, a guest corridor portrait and the earlier daylight reception/lounge. The last two room photos remain uncategorized. Other WordPress property shots are already represented by stronger local masters or retained historical versions.

The WordPress library also contains unrelated luxury-room/spa/pool stock, generic destination placeholders, Envato branding, template avatars, icons, and decorative shapes. They are archived as audit evidence and explicitly excluded from the property albums. A train-themed restaurant picture (`106_511671287.jpg`) and a ceremony decoration photograph (`marraige-mandapa.jpg`) remain identity-unconfirmed. They must not be presented as Brothers Dhaba or this hotel's wedding setup without owner confirmation.

The legacy `/wp-content/uploads/` compatibility archive is left intact. Keeping an old image URL working does not make it an approved image for the redesigned gallery.

## Recovered genuine property film

The original library contains a genuine 44.93-second, 1270×720 hotel film at [`HOTEL-SUN-CITY_2.mp4`](https://hotelthesuncity.com/wp-content/uploads/2024/05/HOTEL-SUN-CITY_2.mp4). Frames show the same reception, clocks, corridors, room and event hall seen in the actual photographs, followed by Sun City Hotel & Banquets branding. Contact frames are in `artifacts/overhaul/contact-sheets/hotel-film.jpg`.

- Untouched original: `assets-source/overhaul-recovered/2113-HOTEL-SUN-CITY_2.mp4` (10,207,013 bytes).
- Optional delivery: `public/videos/suncity-property-film.mp4` (9,478,650 bytes).
- Poster: `public/images/property-archive/property-film-poster.jpg`.
- Provenance, dimensions and hashes: `artifacts/overhaul/video-provenance.json` and `video-metadata.json`.

The delivery file copies the original H.264 bitstream without re-encoding or altering the visuals, removes the music track whose separate rights were not supplied, and moves metadata for progressive playback. Load only after deliberate user action, with native controls, a poster and `preload="none"`. Do not force autoplay or load 9.5 MB with the opening page.

## Image quality and exclusions

The contact sheets cover all 137 DSC/labelled sources, all 14 older originals, all 15 separated campaign images, recovered WordPress images and the 57 new prepared views. They are under `artifacts/overhaul/contact-sheets/`.

Unused items have an explicit reason per file in `unused-media.json`:

- Alternate camera exposures or near-identical angles: retain the source but give the gallery variety rather than repeating a scene dozens of times.
- Exact duplicates or small exports: retain provenance paths and use the larger corresponding master.
- WordPress generated thumbnails: preserve old URLs; display the larger source where available.
- Generated campaign exterior, wedding, dining and room scenes: attractive staged artwork, but not documentary evidence. Keep separate from property photography.
- Unrelated WordPress template photographs, stock amenities, logos and avatars: excluded from hotel claims.
- Destination pictures: recognized as nearby-place references, with distinct reuse-rights review; not mixed into the property gallery.
- Unknown restaurant/ceremony identity: excluded pending confirmation.
- Upstream missing originals: listed with failure evidence; no unrelated substitution.

The new imports rotate by EXIF and produce responsive-ready JPEG masters up to 2560px on the long edge without upscaling. They strip metadata; no furnishings, building proportions, room size or venue arrangements are fabricated. Source photographs remain in mixed warm lighting; exposure/white-balance or perspective refinements may be applied conservatively, with originals and edit provenance retained.

## Limits and handoff

Media provenance establishes where a file came from. It does not independently prove current physical condition, room inventory, furnishing changes, service inclusions or separate copyright/music licences. Camera/file dates are not a hotel renovation/current-condition statement.

The lower-resolution existing Superior alternate remains valid as a secondary view, and the Non-AC main remains 1102×582. Current restaurant interior/food photography, named venue capacities and room numerical specifications still require the hotel. No fabricated exterior is needed: genuine daytime and evening building photos exist.

No deployment or Git push was performed. The completed implementation integrates the expanded registry; responsive/browser evidence and final gallery checks are recorded in [the QA report](qa-report.md).
