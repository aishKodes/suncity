export type FactStatus = "VERIFIED" | "CONFLICTING" | "MISSING";
export type ContentFact = {
  topic: string;
  status: FactStatus;
  finding: string;
  sources: string[];
  publicTreatment: string;
};

const hotel = "https://hotelthesuncity.com";
/** Source assertions are not a claim of a fresh physical inspection of the property. */
export const contentAudit: ContentFact[] = [
  {
    topic: "Identity and location",
    status: "VERIFIED",
    finding:
      "Hotel The Suncity, Patrapada, Bhubaneswar, Odisha 751019. The HDFC Bank / Sani Mandir landmarks recur on the hotel site.",
    sources: [`${hotel}/contact-us/`],
    publicTreatment:
      "Publish the stable address; omit the conflicting highway number.",
  },
  {
    topic: "Phone and email",
    status: "VERIFIED",
    finding:
      "The hotel publishes +91 9937829504, reservationhotelsuncity@gmail.com and ggmsuncity@gmail.com.",
    sources: [`${hotel}/contact-us/`, `${hotel}/`],
    publicTreatment: "Direct call and email links.",
  },
  {
    topic: "Room category names",
    status: "VERIFIED",
    finding:
      "Executive, Premium, Superior and Non-AC have distinct legacy pages. The Executive URL uses suite-room; no suite configuration is established.",
    sources: [
      `${hotel}/rooms/`,
      `${hotel}/booking/suite-room/`,
      `${hotel}/booking/non-ac-rooms/`,
    ],
    publicTreatment:
      "Retain categories and exact legacy URLs. Describe the Executive as a room.",
  },
  {
    topic: "Category photography",
    status: "VERIFIED",
    finding:
      "Original photos recovered from matching Executive, Premium, Superior and Non-AC pages. The Premium original is only 450×300.",
    sources: [
      `${hotel}/booking/suite-room/`,
      `${hotel}/booking/double-premium-rooms/`,
      `${hotel}/booking/double-superior-rooms/`,
      `${hotel}/booking/non-ac-rooms/`,
    ],
    publicTreatment:
      "Separate category galleries. Modest framing for the low-resolution Premium photo. No borrowed room or bathroom photos.",
  },
  {
    topic: "Room dimensions and occupancy",
    status: "CONFLICTING",
    finding:
      "Legacy cards and body copy disagree on square feet / square metres and some values. OTA listings use other dimensions and category names.",
    sources: [
      `${hotel}/booking/suite-room/`,
      "https://www.makemytrip.com/hotels/the_suncity-details-bhubaneshwar.html",
      "https://www.goibibo.com/hotels/rooms-of-the-suncity-hotel-in-bhubaneswar-8350256507382536257/",
    ],
    publicTreatment:
      "No invented numerical specifications. Reservations confirms guest allowance and size.",
  },
  {
    topic: "Beds and climate",
    status: "VERIFIED",
    finding:
      "A double bed is visible in original Executive, Premium and Superior photos; Superior air conditioning is visible. Executive AC is supported by the hotel/listings. Non-AC is explicit on the hotel page. Exact mattress dimensions and extra-bed rules are unknown.",
    sources: [
      `${hotel}/booking/non-ac-rooms/`,
      "https://www.booking.com/hotel/in/suncity-bhubaneshwar.html",
      "https://www.goibibo.com/hotels/rooms-of-the-suncity-hotel-in-bhubaneswar-8350256507382536257/",
    ],
    publicTreatment:
      "Publish only these observations. Premium climate and Non-AC bed configuration remain a direct enquiry.",
  },
  {
    topic: "Bathroom configurations",
    status: "MISSING",
    finding:
      "Only the Executive has a clearly attributable bathroom photograph. Premium claims of tubs / robes and shared category assumptions cannot be established.",
    sources: [
      `${hotel}/booking/suite-room/`,
      `${hotel}/booking/double-premium-rooms/`,
    ],
    publicTreatment:
      "Executive bathroom shown on Executive only. Ask the hotel for other category bathrooms.",
  },
  {
    topic: "Booking engine",
    status: "VERIFIED",
    finding:
      "The linked SwiftBook property rendered the correct hotel identity and Executive Double Room, Superior Double Room and Premium Double Room on 24 October 2026. Non-AC was not shown for the sampled dates. The engine reports 48/47/42 square metres, still conflicting with legacy values. Date/guest parameter support and category IDs remain unverified.",
    sources: [
      `${hotel}/`,
      "https://www.swiftbook.io/inst/#home?propertyId=542NTxZzw7UwD5UPzfqsH1n1KziMEpuaE0OTg=&JDRN=Y",
    ],
    publicTreatment:
      "Preserve property URL, provide exact provider labels for three categories, and use direct reservations for Non-AC. No guessed IDs or static rates.",
  },
  {
    topic: "Venue offerings",
    status: "VERIFIED",
    finding:
      "Banquet hall, marriage mandap, conference hall, party hall and meeting rooms are named by the hotel.",
    sources: [`${hotel}/our-services/`],
    publicTreatment:
      "Publish offerings with a planning enquiry. Original space photographs are identified as hotel event spaces.",
  },
  {
    topic: "Venue sizes, capacities and equipment",
    status: "MISSING",
    finding:
      "Current capacity by layout, dimensions, equipment, accessibility, packages and inclusions need hotel confirmation.",
    sources: [`${hotel}/our-services/`],
    publicTreatment:
      "No capacity badges or package promises. Ask for guest count and event requirements.",
  },
  {
    topic: "Brothers Dhaba",
    status: "VERIFIED",
    finding: "The hotel names Brothers Dhaba on its Restaurant page.",
    sources: [`${hotel}/our-services/restaurant/`],
    publicTreatment:
      "Dining page and telephone enquiry. No invented menu, cuisine claim, hours or food photographs.",
  },
  {
    topic: "Restaurant image identity",
    status: "MISSING",
    finding:
      "The restaurant page’s train-themed image has no reliable descriptive attribution. Similar business names in the city cannot establish identity.",
    sources: [`${hotel}/our-services/restaurant/`],
    publicTreatment:
      "Keep recovered file outside public delivery pending confirmation. Use an original geometric table illustration.",
  },
  {
    topic: "Check-in and check-out",
    status: "CONFLICTING",
    finding:
      "The old room pages say 9 AM / noon; Expedia and Hotels.com use different arrival information.",
    sources: [
      `${hotel}/booking/suite-room/`,
      "https://in.hotels.com/ho690312992/the-suncity-bhubaneshwar-india/",
    ],
    publicTreatment:
      "Confirm times on the selected booking, rather than publish a guessed universal rule.",
  },
  {
    topic: "Inventory and facilities",
    status: "CONFLICTING",
    finding:
      "Room inventory totals and claims about pools, spa, bar, coffee shop, valet and free/24-hour services are not consistently supported. Some OTA text also appears generic.",
    sources: [
      `${hotel}/about-us/`,
      `${hotel}/our-services/`,
      "https://www.expedia.co.in/Bhubaneshwar-Hotels-The-Suncity.h21541031.Hotel-Information",
    ],
    publicTreatment:
      "No room-count statistic, star/award assertion, pool/spa promise or unverifiable review.",
  },
  {
    topic: "WhatsApp",
    status: "MISSING",
    finding:
      "The phone is published; authorization/ownership as a WhatsApp contact is not established.",
    sources: [`${hotel}/contact-us/`],
    publicTreatment:
      "No public WhatsApp CTA until hotelFacts.whatsapp.verified is confirmed.",
  },
  {
    topic: "Enquiry delivery",
    status: "MISSING",
    finding: "No approved ENQUIRY_WEBHOOK_URL is supplied in the repository.",
    sources: [],
    publicTreatment:
      "Validated forms, visible delivery error, preserved email fallback. Mock success testing does not assert real hotel delivery.",
  },
  {
    topic: "Rights and asset freshness",
    status: "MISSING",
    finding:
      "Original photographs are recovered from the hotel’s public website; this establishes provenance, not a separately verified copyright license or current-condition guarantee.",
    sources: [`${hotel}/gallery/`],
    publicTreatment:
      "Retain sources and request owner clearance and a new property shoot before release.",
  },
];
