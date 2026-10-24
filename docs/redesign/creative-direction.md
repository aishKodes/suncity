# The Art of Arriving

Creative and implementation record · 24 October 2026

## Audit conclusion

The rejected implementation used the same large photo-and-text pattern for most pages, mixed generated campaign scenes with real hotel photography, borrowed photos across room categories, and repeated broad hospitality copy. Its date/guest controls did not pass values to SwiftBook. A custom fullscreen gallery did not provide native modal focus containment. Unverified WhatsApp links appeared as live contact channels. The underlying Next.js routes, enquiry endpoint, metadata and legacy migration rules were useful and have been retained.

The repository is a Next.js App Router application with React, TypeScript, plain CSS, Lucide icons and Zod. It has no CMS, video, authenticated guest account or real panoramic-tour asset. The original room/service data was split between duplicate modules; public room data now comes from `content/site-content.ts`.

## Direction

Three approaches were considered: a full-screen dark photographic campaign, a terracotta craft-oriented direction, and a light architectural editorial direction. The last makes the strongest use of the authentic but uneven-resolution photo collection. It also supports clear information and accessible contrast without making unsupported claims about the property’s tier.

The concept is **The Art of Arriving**. A limestone field, dark walnut type, a clay italic and a quiet sculptural sun set the identity. The sun references the name and the real reception emblem; it is an abstract brand object, never a model of a hotel room. Fine rules and intentional changes of scale give the pages rhythm.

The reference sites were studied for principles, not copied: [Aman](https://www.aman.com/) for a calm reservation hierarchy; [EDITION](https://www.editionhotels.com/) for expressive type and photography; [Design Hotels](https://www.designhotels.com/) for editorial sequences; [Six Senses](https://www.sixsenses.com/en/) for clear accommodation and experience navigation. Their facilities, classifications, stories and photographs are not transferred to The Suncity.

## Shared design system

| Role                            | Value     |
| ------------------------------- | --------- |
| Limestone paper                 | `#f6f3ec` |
| Warm sand                       | `#eeeadf` |
| Deep sand                       | `#e4ded0` |
| Espresso type and event chapter | `#302820` |
| Muted body copy                 | `#655c52` |
| Clay emphasis / links           | `#80452f` |
| Antique bronze / sculpture      | `#a98254` |
| Pale bronze on dark             | `#d8c4a3` |
| Rules                           | `#d4cfc4` |

Display type is Bodoni Moda, 400/500, normal and true italic. Body and interface type is DM Sans, 400–700. Both are self-hosted by Next.js and distributed under SIL OFL 1.1: [Bodoni Moda license](https://github.com/google/fonts/blob/main/ofl/bodonimoda/OFL.txt), [DM Sans license](https://github.com/google/fonts/blob/main/ofl/dmsans/OFL.txt). License notices are retained under `public/licenses/`.

Display sizes use fluid CSS, with smaller mobile values rather than a scaled desktop canvas. Content width is capped at 1640px; gutters run from 20–96px. Section spacing is 76px on phones and fluid on desktop. Buttons are rectangular, with restrained directional arrows. Navigation remains available while scrolling; the phone layout keeps reservation and menu controls immediately accessible.

## Page compositions

- Homepage: asymmetric arrival spread, property story with two differently scaled photos, a large Executive room feature, a room-category list, dark event chapter, geometric dining still life, city links and final invitation.
- Rooms: a navigable collection, one photographic spread per room, a deliberately contained low-resolution Premium image, a readable comparison and individual room pages.
- Room detail: category title, panoramic photographic framing, a specification list, booking aside, category-only gallery, practical policies, FAQs and next-room navigation.
- Events: a dark editorial opening with a wide original venue view, space gallery, a three-step planning sequence and a quote form. No invented capacity or package badges.
- Dining: a type-led composition with an original CSS plate drawing and direct menu/hours enquiry. It does not imply that a stock dish or unverified restaurant interior belongs to the hotel.
- Gallery: original photographs only, category filters and a native modal lightbox.
- Information: split photographic openings, editorial columns and clear lists for About, city, contact, local pages, policies and the retained journal.

## Motion and 3D

The nine-layer solar disc uses CSS perspective, material highlights and shadows. It responds to a mouse pointer without a continuous JavaScript animation loop, canvas or WebGL dependency. Fine hover transitions provide feedback on photos and links. Reduced motion and touch devices use static geometry. No scroll interception, loading screen or synthetic room tour is present.

`Room.panorama` is an optional real-tour URL with a label. No tour is rendered unless a verified asset is supplied. This is a content extension point, not a fabricated tour or a finished 360 viewer.

## Mobile behavior

The hero rearranges into type, compact copy and a new image crop. Room layouts become readable sequences, while the comparison scrolls in its own container. Photos open with touch-friendly controls and swipe navigation. The fullscreen navigation uses a native dialog with focus containment and Escape behavior. A sticky call/reservation bar is shown on the main conversion pages. Unsupported WhatsApp contact is omitted.

## Delivery boundary

This work is local on `codex/art-of-arriving`. No production deployment or remote push is part of this redesign approval. The production domain, redirects and booking property are preserved. Real enquiry delivery still requires the approved hotel webhook; local QA uses a fixture for success-path testing.
