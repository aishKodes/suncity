# Hotel The Suncity website review

This is the review version for the corrections requested by the Group General Manager on 18 November and 26 December 2026. The Vercel preview is separate from the existing hotel website and DNS.

The [Vercel review site](https://suncity-psi.vercel.app/) is interactive. The offline review can also be generated locally with npm run review:manager after the manager and overhaul tests. Open artifacts/manager-review/review.html in a browser. It contains 24 views at desktop, tablet and phone widths. Use the controls above the screenshots to switch views. The phone toolbar appears in its normal position in the opening view and after the content in full-length captures to keep text visible.

## Confirm before publishing

- [ ] Supply the BookingGenie property ID, secure booking URL and any integration instructions. Confirm that the hotel name, all available categories, taxes, date selection and reservation process are correct.
- [ ] Supply current tariffs for all four rooms, occupancy and extra-bed rules, meal plans, taxes and validity dates. The preview accepts rate enquiries until these details are available.
- [x] The 24×7 contact numbers are +91 99378 29504 for mobile and WhatsApp and 0674 2470355 for the landline. All call actions use the mobile.
- [ ] Confirm receipt of a test enquiry with Reservations and check the two review destinations on a signed-in device.
- [ ] Check each room photograph below. Confirm the restaurant name, menu and service hours, and share approved dining images.
- [x] Retain the tours and packages as reviewed by the Group General Manager.
- [x] Replace all earlier event photographs with the ten new views and update the management title throughout the site.
- [ ] Review the guest excerpts, service details, check-in and cancellation terms.
- [ ] Approve the final revised preview before publishing.

## Room review

| Room | Existing URL | Dedicated photographs | What to check |
| --- | --- | ---: | --- |
| Premium AC Room | /booking/double-premium-rooms/ | 2 | Both views have matching headboard and wall art. |
| Executive AC Room | /booking/suite-room/ | 6 | Confirm the desk, wardrobe, seating and bed views. |
| Superior AC Room | /booking/double-superior-rooms/ | 1 | Confirm the category and provide a second angle if available. |
| Standard Non-AC Room | /booking/non-ac-rooms/ | 1 | Confirm the room shown in the file labelled STANDARD NON AC.jpg. |

The dedicated room galleries share no image files. Three supplied AC files had conflicting labels and were left out. The earlier film and outdated property views were removed from the visitor experience. The [banquet page](https://suncity-psi.vercel.app/our-services/banquet-hall-bhubaneswar/) shows five selected photographs and offers all ten in the slideshow and full-screen viewer. The restaurant page uses an illustrated place setting while its name and photography are being confirmed. The old site and the [hotel listing](https://www.goibibo.com/hotels/the-suncity-hotel-in-bhubaneswar-8350256507382536257/) differ on the name.

The [gallery](https://suncity-psi.vercel.app/gallery/#photographs) includes 59 property images and eight approved guest photographs. The [guest album](https://suncity-psi.vercel.app/guest-reviews/#guest-photos) shows the selected lobby and lounge portraits separately from the reviews. The homepage features three of these photos. Seven repetitive or incidental shots, including a view of the reception screen, were omitted. The site adjusts light, colour and framing at display time. The original files remain unchanged.

## What guests can do

The rooms, weddings and celebrations, banquet, meetings, conference, restaurant, business stays, services, gallery, tours, reviews, about and contact pages are linked in the navigation. The hotel details include one official mobile, the reception landline, reservations and management emails, map and directions.

Book now currently opens the existing SwiftBook page for Hotel The Suncity in Bhubaneswar. Guests enter booking dates on that provider. The separate rate form checks dates, room preference and guest count, then prepares a message for the hotel. It does not reserve a room. The 11 tour pages offer an itemised enquiry with optional room pricing. The seasonal offers section asks Reservations for current terms.

The [reviews page](https://suncity-psi.vercel.app/guest-reviews/) shows a December 2026 rating snapshot and links to [Tripadvisor](https://www.tripadvisor.in/Hotel_Review-g297661-d12952894-Reviews-Hotel_the_Suncity-Bhubaneswar_Khurda_District_Odisha.html), [Google Maps](https://www.google.com/maps/search/?api=1&query=Suncity%20Hotel%20Patrapada%20Bhubaneswar&query_place_id=ChIJ_____8unGToRbcDplPsJIAM) and the [Google review form](https://search.google.com/local/writereview?placeid=ChIJ_____8unGToRbcDplPsJIAM). The Maps listing matches the hotel phone, address and domain. The review form requests sign-in. Tripadvisor lists the hotel beside HDFC Bank opposite Sani Mandir. Its automated browser check returned 403, so confirm the guest journey on a normal device. The two brand marks come from [Google](https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png) and [Simple Icons](https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/tripadvisor.svg). Review excerpts link to [MakeMyTrip](https://www.makemytrip.com/hotels/hi/the_suncity-details-bhubaneshwar.html). Recheck the dated ratings before launch.

The [Odisha travel collection](https://suncity-psi.vercel.app/sightseeing-tours/) includes five destination trips, three combined circuits and three heritage, family and custom routes. Suggested hours, road times and distances are planning estimates. Reservations must confirm pickups, service availability, prices and inclusions. Sources include Odisha Tourism’s [Bhubaneswar guide](https://odishatourism.gov.in/en/destinations/bhubaneswar), [Puri](https://odishatourism.gov.in/en/destinations/puri), [Konark](https://odishatourism.gov.in/en/konark-festival), [Nandankanan](https://odishatourism.gov.in/en/places/nandankanan-zoological-park), [Satapada](https://odishatourism.gov.in/en/places/satapada-chilika) and [Puri district](https://puri.odisha.gov.in/en/tourism/tourist-places/chilika-satpada). Eleven destination photographs have author, source and licence links in [the credits](../content/destination-credits.json) and on the tour page.

## Implementation and checks

The complete property booking link goes in `NEXT_PUBLIC_BOOKINGGENIE_URL` after the hotel confirms how BookingGenie should be integrated. Rebuild after setting the property URL. Provider-specific availability, tariffs, payment, and confirmation have yet to be tested. The existing SwiftBook link was checked through to the correctly named property. No transaction was made.

With no `ENQUIRY_WEBHOOK_URL`, contact and venue forms prepare messages the visitor sends in their own app. Feedback is addressed to management. A configured receiver supports direct delivery with validation and failure handling. The delivery tests used an isolated local receiver. No hotel enquiry was sent.

The production build, lint, type checking and production dependency audit passed. The Next.js patch release is 16.4.6. The browser report from npm run qa:overhaul covers 47 sitemap pages, 129 internal destinations and 101 old URLs. The old URLs returned 30 retained pages, 41 permanent redirects and 30 deliberate 410 responses for obsolete pages. All 86 recoverable legacy image URLs remain available. [Three already-missing files](../migration/legacy-media-unavailable.json) would need to come from a backup. Search rankings require monitoring after launch.

The manager checks from npm run qa:manager passed at 1440, 768 and 390 pixels. The responsive review covers all 47 pages at desktop, tablet and emulated Android and iPhone sizes. Additional visual checks cover the main revised pages at five widths, with automated accessibility scans at desktop and phone widths. Chrome and WebKit tests cover gallery gestures, keyboard navigation, focus handling and mobile interactions. Physical device testing and live delivery checks remain part of launch review.
