# Content integrity and missing assets

Reviewed 24 October 2026. The structured fact inventory is `content/content-audit.ts`; generated file dimensions, hashes and duplicate checks are in `artifacts/redesign/media-audit.json`.

## Source inventory

The original [hotel website](https://hotelthesuncity.com/), [rooms](https://hotelthesuncity.com/rooms/), [Executive](https://hotelthesuncity.com/booking/suite-room/), [Non-AC](https://hotelthesuncity.com/booking/non-ac-rooms/), [restaurant](https://hotelthesuncity.com/our-services/restaurant/) and [contact](https://hotelthesuncity.com/contact-us/) pages were revisited. The repository also retains its complete 101-URL legacy crawl.

The category names, Patrapada address, reservations phone, emails, named event offerings and SwiftBook link are supported by the hotel’s material. Room dimensions conflict within the legacy site. Original Executive, Superior, Premium and Non-AC photos are attributable to their matching room pages. This verifies source association rather than current physical condition.

The live SwiftBook property was also opened successfully. It showed the correct hotel identity and the labels Executive Double Room, Superior Double Room and Premium Double Room. Those labels are now displayed at the handoff. Non-AC was not shown for the sampled dates, so its page directs the guest to reservations. The engine lists different areas again (48/47/42 square metres); exact dimensions still need owner reconciliation. No provider rate or discount is copied into the website.

Cross-checks used [Booking.com](https://www.booking.com/hotel/in/suncity-bhubaneshwar.html), [MakeMyTrip](https://www.makemytrip.com/hotels/the_suncity-details-bhubaneshwar.html), [Goibibo](https://www.goibibo.com/hotels/rooms-of-the-suncity-hotel-in-bhubaneswar-8350256507382536257/) and [Expedia](https://www.expedia.co.in/Bhubaneshwar-Hotels-The-Suncity.h21541031.Hotel-Information). They corroborate the property and room offering but also introduce inconsistent names, areas, arrival times and facilities. A listing is not enough to resolve those contradictions. Booking.com’s full page required a browser challenge; indexed information was useful only as corroboration.

## Asset treatment

| Group                            | Source and use                                                                                                                                |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Reception, corridor, sun emblem  | Original hotel-site photography. Main identity and arrival images.                                                                            |
| Executive                        | Two original room views and one attributable bathroom. Used only for Executive.                                                               |
| Superior                         | Two original views. Used only for Superior.                                                                                                   |
| Premium                          | Recovered `double-premium-rooms-1.jpg`, 450×300. Presented in a smaller frame, with no AI upscaling.                                          |
| Non-AC                           | Recovered `nonac-room.jpg` and `non-ac-room-500x360.jpg`. Layout variation is made clear.                                                     |
| Events                           | Five original venue photographs, with no synthetic wedding décor added. Meeting-space imagery is identified where it is representative.       |
| Restaurant                       | One ambiguous train-themed image recovered from the official page. Kept in `assets-source/recovered-unverified/`; not used publicly.          |
| Campaign / generated derivatives | Supplied files under `assets/`, `public/images/latest/` and `public/images/enhanced/` are retained as archives. No redesigned page uses them. |
| Video and 360 tours              | None verified or supplied. No fabricated replacements.                                                                                        |

Next.js serves responsive AVIF/WebP derivatives of the original photos. Explicit image containers reserve space before loading. Hero images are eager, with high fetch priority; secondary photos load lazily. Original files remain unchanged. Crop choices favor the visible room or architectural detail rather than generating extra image content.

No unrelated stock hotel photography is introduced. Original-site provenance is not separate proof of copyright ownership. The owner should confirm usage rights and whether the photos still reflect current conditions.

## Needed from the hotel

| Priority | Information or asset                                                                               | Current interface treatment                                                                        |
| -------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1        | Canonical sellable room names and SwiftBook category IDs                                           | Established names and property-level handoff; no guessed category mapping.                         |
| 1        | Area in one verified unit, permitted adults/children, bed sizes, extra-bed rules for each category | Numeric values omitted. Direct reservations guidance.                                              |
| 1        | Current check-in/out, ID/age rules, meal plans, cancellation/payment terms                         | Booking-summary confirmation and general policy guidance. No card images or sensitive card fields. |
| 1        | Approved enquiry recipient/webhook                                                                 | Clear delivery failure with prepared-email/call fallback; no false success.                        |
| 1        | Confirmed WhatsApp account and permission to publish it                                            | WhatsApp CTAs hidden.                                                                              |
| 2        | New Premium photos and bathroom photos for Premium, Superior and Non-AC                            | Smaller Premium frame; no cross-category bathrooms.                                                |
| 2        | Verified restaurant interior, food photos, menu, cuisine, hours and reservation process            | Type-led dining page and phone enquiry.                                                            |
| 2        | Venue dimensions, capacity by layout, accessibility, AV, catering and décor inclusions             | Planning form and quote-based confirmation.                                                        |
| 2        | Current parking, housekeeping, laundry and room-service terms                                      | Described as enquiries, with no free/24-hour guarantee.                                            |
| 3        | New exterior hero, arrival sequence, property video, licensed city photography                     | Original reception and interior story.                                                             |
| 3        | Real panoramic/360 files and documented room identity                                              | Optional URL architecture exists; no tour is published.                                            |

Do not carry forward legacy statements about infinity pools, spa, bars, global chefs, free laundry, exact travel times, room totals, discounts, awards or unattributed reviews without fresh written confirmation.
