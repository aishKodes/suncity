# Hotel The Suncity website review

This is the review version for the corrections requested by the Group General Manager on 18 November. The Vercel preview is separate from the existing hotel website and DNS.

The [Vercel review site](https://suncity-psi.vercel.app/) is interactive. The offline review can also be generated locally with npm run review:manager after the manager and overhaul tests. Open artifacts/manager-review/review.html in a browser. It contains 23 views at desktop, tablet and phone widths. Use the controls above the screenshots to switch views. The phone toolbar appears in its normal position in the opening view and after the content in full-length captures to keep text visible.

## Confirm before publishing

- [ ] Supply the BookingGenie property ID, secure booking URL and any integration instructions. Confirm that the hotel name, all available categories, taxes, date selection and reservation process are correct.
- [ ] Supply current tariffs for all four rooms, occupancy and extra-bed rules, meal plans, taxes and validity dates. The preview accepts rate enquiries until these details are available.
- [ ] Confirm the authorised WhatsApp number. The preview uses the published reservations mobile, +91 99378 29504. Confirm where contact and event enquiries should arrive, then verify receipt with the team.
- [ ] Check each room photograph below. Supply the promised current hotel and banquet photographs, plus any approved dining images. Confirm the restaurant name, menu and service hours.
- [ ] Approve the proposed sightseeing routes, transport arrangements and pricing by enquiry. Review the guest excerpts, service details, check-in and cancellation terms.
- [ ] Approve the final revised preview before publishing.

## Room review

| Room | Existing URL | Dedicated photographs | What to check |
| --- | --- | ---: | --- |
| Premium AC Room | /booking/double-premium-rooms/ | 2 | Both views have matching headboard and wall art. |
| Executive AC Room | /booking/suite-room/ | 6 | Confirm the desk, wardrobe, seating and bed views. |
| Superior AC Room | /booking/double-superior-rooms/ | 1 | Confirm the category and provide a second angle if available. |
| Standard Non-AC Room | /booking/non-ac-rooms/ | 1 | Confirm the room shown in the file labelled STANDARD NON AC.jpg. |

The dedicated room galleries share no image files. Eight additional WebP images from the September property shoot appear across the homepage, events, gallery and About pages. Three supplied AC files had conflicting labels and were left out. The earlier film and outdated property views were removed from the visitor experience. Current banquet pictures come from the available hotel shoot and remain provisional. The restaurant page uses an illustrated place setting while its name and photography are being confirmed. The old site and the [hotel listing](https://www.goibibo.com/hotels/the-suncity-hotel-in-bhubaneswar-8350256507382536257/) differ on the name.

The [gallery](https://suncity-psi.vercel.app/gallery/#photographs) includes 74 property images and eight approved guest photographs. The [guest album](https://suncity-psi.vercel.app/guest-reviews/#guest-photos) shows the selected lobby and lounge portraits separately from the reviews. The homepage features three of these photos. Seven repetitive or incidental shots, including a view of the reception screen, were omitted. The site adjusts light, colour and framing at display time. The original files remain unchanged.

## What guests can do

The rooms, weddings and celebrations, banquet, meetings, conference, restaurant, business stays, services, gallery, tours, reviews, about and contact pages are linked in the navigation. The hotel details include both mobile numbers, the reception landline, reservations and management emails, map and directions.

Book now currently opens the existing SwiftBook page for Hotel The Suncity in Bhubaneswar. Guests enter booking dates on that provider. The separate rate form checks dates, room preference and guest count, then prepares a message for the hotel. It does not reserve a room. Each of the four sightseeing itineraries also offers a detailed quote request.

Short guest review excerpts link back to [MakeMyTrip](https://www.makemytrip.com/hotels/hi/the_suncity-details-bhubaneshwar.html). Guests can send feedback to management or call reception. The tour pages offer Bhubaneswar, Puri, Konark and a custom Odisha trip. Their suggested routes draw on [Odisha Tourism’s Bhubaneswar guide](https://odishatourism.gov.in/en/destinations/bhubaneswar), [Puri](https://odishatourism.gov.in/en/destinations/puri), [district visitor information](https://puri.odisha.gov.in/en/tourism/places-of-interest) and [Ramachandi](https://puri.odisha.gov.in/en/tourism/tourist-places/ramachandi). Seven destination photographs have individual author, source and licence links [in the credits](../content/destination-credits.json) and on the tour page.

## Implementation and checks

The complete property booking link goes in `NEXT_PUBLIC_BOOKINGGENIE_URL` after the hotel confirms how BookingGenie should be integrated. A rebuild is needed for this or `NEXT_PUBLIC_HOTEL_WHATSAPP`. Provider-specific availability, tariffs, payment, and confirmation have yet to be tested. The existing SwiftBook link was checked through to the correctly named property. No transaction was made.

With no `ENQUIRY_WEBHOOK_URL`, contact and venue forms prepare messages the visitor sends in their own app. Feedback is addressed to management. A configured receiver supports direct delivery with validation and failure handling. The delivery tests used an isolated local receiver. No hotel enquiry was sent.

The production build, lint, type checking and production dependency audit passed. The Next.js patch release is 16.4.6. The browser report from npm run qa:overhaul covers 36 sitemap pages, 84 internal destinations and 101 old URLs. The old URLs returned 30 retained pages, 41 permanent redirects and 30 deliberate 410 responses for obsolete pages. All 86 recoverable legacy image URLs remain available. [Three already-missing files](../migration/legacy-media-unavailable.json) would need to come from a backup. Search rankings require monitoring after launch.

The manager checks from npm run qa:manager passed at 1440, 768 and 390 pixels. Layout checks covered 20 pages at five widths, with 40 automated accessibility scans at desktop and phone widths. Chrome and WebKit tests cover gallery gestures, keyboard navigation, focus handling and mobile interactions. Physical device testing and live delivery checks remain part of launch review.
