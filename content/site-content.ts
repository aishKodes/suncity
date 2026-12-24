export type Room = {
  slug: string;
  name: string;
  href: string;
  eyebrow: string;
  summary: string;
  introduction: string;
  image: string;
  gallery: string[];
  features: string[];
  climate: string;
  bed: string;
  tariff: string;
  bookingName?: string;
  imageNote?: string;
  panorama?: { url: string; label: string };
};

// Preserve established URLs while displaying management's four room categories.
export const rooms: Room[] = [
  {
    slug: "double-premium-rooms",
    name: "Premium AC Room",
    bookingName: "Premium Double Room",
    href: "/booking/double-premium-rooms/",
    eyebrow: "Premium",
    summary:
      "A double bed, reading lights on either side and a timber headboard give the room a cosy feel after a day in the city.",
    introduction:
      "Settle into a cool room after exploring Bhubaneswar. Twin bedside lights let one guest read while the other rests, and a broad headboard frames the double bed.",
    image: "/images/property-archive/premium-restored.jpg",
    gallery: [
      "/images/property-archive/premium-restored.jpg",
      "/images/rooms/premium-bed.webp",
    ],
    features: [
      "Bedside lighting",
      "Guest Wi-Fi",
      "Housekeeping",
      "Room service",
    ],
    climate: "Air-conditioned",
    bed: "Double bed",
    tariff: "Select your dates for the nightly Premium rate and meal options.",
  },
  {
    slug: "suite-room",
    name: "Executive AC Room",
    bookingName: "Executive Double Room",
    href: "/booking/suite-room/",
    eyebrow: "Executive",
    summary:
      "Work by the window, put your bags away in the wardrobe and unwind in a room with a double bed and a private bathroom.",
    introduction:
      "A writing desk by the window gives you space to work between appointments. The wardrobe and separate seating area come in handy on longer visits to Patrapada.",
    image: "/images/property/executive.jpg",
    gallery: [
      "/images/property/executive.jpg",
      "/images/property-archive/executive-wide-view.jpg",
      "/images/property/executive-portrait.jpg",
      "/images/property/executive-desk.jpg",
      "/images/property-archive/executive-seating.jpg",
      "/images/property-archive/executive-portrait-wide.jpg",
    ],
    features: ["Writing desk", "Wardrobe", "Guest Wi-Fi", "Private bathroom"],
    climate: "Air-conditioned",
    bed: "Double bed",
    tariff: "Check the Executive rate for your dates and number of guests.",
  },
  {
    slug: "double-superior-rooms",
    name: "Superior AC Room",
    bookingName: "Superior Double Room",
    href: "/booking/double-superior-rooms/",
    eyebrow: "Superior",
    summary:
      "A compact air-conditioned room with a double bed, a wardrobe and a spot to sit down with a cup of tea.",
    introduction:
      "Unpack in the tall wardrobe and make yourself at home. A chair and side table sit beside the bed, with reading lights within easy reach at night.",
    image: "/images/property-archive/superior-restored.jpg",
    gallery: ["/images/property-archive/superior-restored.jpg"],
    features: ["Wardrobe", "Side table", "Guest Wi-Fi", "Housekeeping"],
    climate: "Air-conditioned",
    bed: "Double bed",
    tariff:
      "Choose your dates to see the Superior tariff and available rate plans.",
  },
  {
    slug: "non-ac-rooms",
    name: "Standard Non-AC Room",
    href: "/booking/non-ac-rooms/",
    eyebrow: "Standard",
    summary:
      "A private room with a ceiling fan, a double bed and a small seating area by the window.",
    introduction:
      "For guests who prefer a fan to air conditioning, the Standard room has a ceiling fan, a wall-mounted TV and a pair of chairs by the window. Ask reservations about availability for your travel dates.",
    image: "/images/rooms/standard-non-ac.webp",
    gallery: ["/images/rooms/standard-non-ac.webp"],
    features: ["Ceiling fan", "Television", "Seating area", "Housekeeping"],
    climate: "Non-air-conditioned",
    bed: "Double bed",
    tariff:
      "Request the Standard Non-AC nightly rate directly from reservations.",
  },
];

export type Service = {
  slug: string;
  name: string;
  href: string;
  eyebrow: string;
  summary: string;
  introduction: string;
  image: string;
  gallery: string[];
  highlights: string[];
  audience: string;
  imageNote?: string;
};

export const services: Service[] = [
  {
    slug: "marriage-mandap-bhubaneswar",
    name: "Marriage Mandap",
    href: "/our-services/marriage-mandap-bhubaneswar/",
    eyebrow: "Rituals & new beginnings",
    summary:
      "A place for the ceremony, the family and everything the day means to you.",
    introduction:
      "Bring your wedding plans to the hotel’s events team. Plan the ceremony, reception and accommodation together at one address. Share your rituals, dates and guest list to begin shaping the occasion together.",
    image: "/images/property-archive/banquet-aisle.jpg",
    gallery: [
      "/images/property-archive/banquet-aisle.jpg",
      "/images/collection/banquet-at-the-table.webp",
      "/images/collection/banquet-arrival.webp",
      "/images/property-archive/banquet-hall-perspective.jpg",
    ],
    highlights: ["Wedding ceremonies", "Family occasions", "Venue planning"],
    audience: "For ceremonies and the gatherings around them.",
    imageNote:
      "Hotel banquet photographs show existing event spaces. Ceremony décor is arranged separately.",
  },
  {
    slug: "banquet-hall-bhubaneswar",
    name: "Banquet Hall",
    href: "/our-services/banquet-hall-bhubaneswar/",
    eyebrow: "Room for your occasion",
    summary:
      "Receptions, milestones and evenings that bring everyone together.",
    introduction:
      "Timber-lined ceilings, patterned light and an open floor give the banquet hall its character. The hotel’s photographs show different seating arrangements. Discuss your guest list and the flow of the day with the events team to find the right configuration.",
    image: "/images/property-archive/banquet-hall-perspective.jpg",
    gallery: [
      "/images/property-archive/banquet-hall-perspective.jpg",
      "/images/property-archive/banquet-corner-tables.jpg",
      "/images/property-archive/banquet-aisle.jpg",
      "/images/property-archive/banquet-lectern-view.jpg",
      "/images/collection/banquet-dividing-mirror.webp",
      "/images/collection/banquet-arrival.webp",
      "/images/property-archive/banquet-table-florals.jpg",
      "/images/property/event-stage.jpg",
    ],
    highlights: [
      "Wedding receptions",
      "Social occasions",
      "Seating arrangements",
    ],
    audience: "For receptions, anniversaries and family celebrations.",
  },
  {
    slug: "conference-hall-bhubaneswar",
    name: "Conference Hall",
    href: "/our-services/conference-hall-bhubaneswar/",
    eyebrow: "A meeting of minds",
    summary:
      "Space for presentations, shared ideas and time together away from the everyday.",
    introduction:
      "Plan a presentation, seminar, workshop or company meeting in the conference hall. The team can discuss a layout and quote around your requirements.",
    image: "/images/property/conference.jpg",
    gallery: [
      "/images/property/conference.jpg",
      "/images/property/conference-perspective.jpg",
      "/images/collection/conference-last-row.webp",
      "/images/property/event-stage.jpg",
    ],
    highlights: ["Conferences", "Seminars", "Company gatherings"],
    audience: "For professional groups planning a gathering in Bhubaneswar.",
  },
  {
    slug: "party-hall",
    name: "Party Hall",
    href: "/our-services/party-hall/",
    eyebrow: "Make a date of it",
    summary:
      "Birthdays, anniversaries and a good reason to bring your favourite people together.",
    introduction:
      "A dedicated party hall gives your occasion a place of its own. Share the date, approximate guest count and kind of gathering you have in mind. The hotel can talk through seating, timing and available arrangements.",
    image: "/images/property-archive/banquet-corner-tables.jpg",
    gallery: [
      "/images/property-archive/banquet-corner-tables.jpg",
      "/images/property-archive/banquet-table-florals.jpg",
      "/images/collection/banquet-by-window.webp",
      "/images/property-archive/banquet-aisle.jpg",
    ],
    highlights: ["Birthdays", "Anniversaries", "Family gatherings"],
    audience: "For personal milestones and private celebrations.",
    imageNote:
      "The hotel’s event spaces, photographed with banquet arrangements. Confirm the specific hall and layout with the team.",
  },
  {
    slug: "meeting-rooms",
    name: "Meeting Rooms",
    href: "/our-services/meeting-rooms/",
    eyebrow: "Space to focus",
    summary:
      "For the conversations that call for a quieter setting and a smaller group.",
    introduction:
      "For a working session, interview or private discussion, ask the hotel about its meeting-room offering. Share your group size and any presentation needs so the team can recommend a suitable space and confirm equipment.",
    image: "/images/property/conference.jpg",
    gallery: ["/images/property/conference.jpg"],
    highlights: ["Working sessions", "Interviews", "Private discussions"],
    audience: "For small business groups and focused conversations.",
    imageNote:
      "Conference-space photograph. The hotel will confirm the specific meeting room and layout.",
  },
  {
    slug: "restaurant",
    name: "Restaurant",
    href: "/our-services/restaurant/",
    eyebrow: "The pleasure of a shared table",
    summary:
      "A meal, a conversation, a little time together. Dining at The Suncity.",
    introduction:
      "Visit the restaurant at Hotel The Suncity. Whether you are staying with us or planning a meal with family, contact the team for the current menu, service times and table availability.",
    image: "/images/property/reception-desk.jpg",
    gallery: [],
    highlights: [
      "Restaurant enquiries",
      "Family meals",
      "Group dining enquiries",
    ],
    audience: "Ask about dining for your stay or your gathering.",
    imageNote: "The hotel’s sun emblem, photographed at reception.",
  },
];

export const guestServices = [
  {
    title: "Guest Wi-Fi",
    text: "Ask reception for the guest Wi-Fi network and access details.",
  },
  {
    title: "Airport transfers",
    text: "Enquire in advance about paid airport pickup and drop-off. Share your flight details to confirm arrangements and charges.",
  },
  {
    title: "Newspapers",
    text: "Ask reception about newspaper availability during your stay.",
  },
  {
    title: "Safe-deposit assistance",
    text: "Ask the team about current safe-deposit facilities and arrangements for valuables.",
  },
  {
    title: "Room service",
    text: "Ask the hotel team about current in-room dining hours and availability.",
  },
  {
    title: "Housekeeping",
    text: "Guest-room housekeeping forms part of the hotel stay.",
  },
  {
    title: "Guest security",
    text: "Speak to reception for security assistance during your stay.",
  },
  {
    title: "Parking",
    text: "Contact the hotel before arrival to confirm current parking arrangements.",
  },
  {
    title: "Laundry assistance",
    text: "Contact reception for laundry collection times, turnaround and charges.",
  },
  {
    title: "Local assistance",
    text: "The hotel team can help with directions and practical stay information.",
  },
];

export const attractions = [
  {
    name: "Khandagiri & Udayagiri Caves",
    text: "Rock-cut caves and a distinctive heritage landscape on the Bhubaneswar trail.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Odisha State Museum",
    text: "Archaeology, manuscripts, art and collections that introduce the history of Odisha.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Museum of Tribal Arts & Artefacts",
    text: "Explore objects, craft and material culture associated with Odisha’s tribal communities.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Pathani Samanta Planetarium",
    text: "A stop for astronomy and public science education in the city.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Odisha Modern Art Gallery",
    text: "A place to explore contemporary art. Confirm current exhibitions before visiting.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Ekamra Haat",
    text: "Browse crafts, handlooms and local artistic traditions in Bhubaneswar.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Dhauli Shanti Stupa",
    text: "A peaceful landmark on a heritage journey through the Bhubaneswar area.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Lingaraj Temple",
    text: "A major living temple in Bhubaneswar’s Old Town. Check visitor access rules before arrival.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Mukteswar Temple",
    text: "A finely detailed temple on the city’s architectural heritage trail.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Rajarani Temple",
    text: "An atmospheric stop for Odisha’s temple architecture and stone craftsmanship.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Nandankanan Zoological Park",
    text: "A separate outing for wildlife and nature. Check current tickets, opening days and visitor guidance.",
    group: "In and around Bhubaneswar",
  },
  {
    name: "Jagannath Temple, Puri",
    text: "A major pilgrimage destination in Puri. Plan travel separately and check temple access requirements.",
    group: "Coastal excursions",
  },
  {
    name: "Puri Beach",
    text: "Make time for the coast and the seaside atmosphere of Puri. Check local conditions before travelling.",
    group: "Coastal excursions",
  },
  {
    name: "Konark Sun Temple",
    text: "An architectural destination on Odisha’s coastal heritage route. Allow time for a separate excursion.",
    group: "Coastal excursions",
  },
  {
    name: "Chilika Lake, Satapada",
    text: "Explore the lagoon landscape from Satapada. Arrange any boating with an authorised operator.",
    group: "Coastal excursions",
  },
  {
    name: "Gundicha Temple, Puri",
    text: "Follow the Rath Yatra route along Grand Road. Check access before your visit.",
    group: "Coastal excursions",
  },
  {
    name: "Chandrabhaga Beach",
    text: "Take a break on the Bay of Bengal coast near Konark Sun Temple.",
    group: "Coastal excursions",
  },
  {
    name: "Gopalpur-on-Sea",
    text: "A longer coastal journey towards the seaside setting of Gopalpur.",
    group: "Further into Odisha",
  },
  {
    name: "Similipal",
    text: "A forest and wildlife destination requiring separate travel planning and current entry guidance.",
    group: "Further into Odisha",
  },
  {
    name: "Bhitarkanika",
    text: "Mangrove landscapes and wildlife experiences. Check seasonal access and official booking requirements.",
    group: "Further into Odisha",
  },
];

export const localPages = {
  "hotel-near-aiims-bhubaneswar": {
    title: "Hotel Near AIIMS Bhubaneswar",
    eyebrow: "A practical Patrapada base",
    description:
      "A comfortable hotel option in Patrapada for patients, families, medical professionals and other visitors travelling to the AIIMS Bhubaneswar area.",
    intent: "AIIMS Bhubaneswar",
    image: "/images/property/reception-arrival.jpg",
  },
  "hotel-near-khandagiri-bhubaneswar": {
    title: "Hotel Near Khandagiri, Bhubaneswar",
    eyebrow: "Stay close to south Bhubaneswar",
    description:
      "Stay in Patrapada with straightforward access towards Khandagiri and the wider south Bhubaneswar area, whether the visit is for work, family or leisure.",
    intent: "Khandagiri",
    image: "/images/property/exterior.jpg",
  },
  "hotel-near-near-near-wonderla-bhubaneswar": {
    title: "Hotel Near Wonderla Bhubaneswar",
    eyebrow: "A family-friendly city base",
    description:
      "Combine a comfortable hotel stay in Patrapada with a family visit towards Wonderla Bhubaneswar. Confirm current travel time with maps before setting out.",
    intent: "Wonderla Bhubaneswar",
    image: "/images/property/executive.jpg",
  },
  "hotel-near-near-soa-university-bhubaneswar": {
    title: "Hotel Near SOA University, Bhubaneswar",
    eyebrow: "For campus visits and family stays",
    description:
      "A Patrapada hotel for families, guests and professionals travelling to the SOA University area and nearby parts of Bhubaneswar.",
    intent: "SOA University",
    image: "/images/property/reception-arrival.jpg",
  },
} as const;

export const posts = [
  {
    path: "/2024/07/10/discover-comfort-and-convenience-at-hotel-the-suncity-bhubaneswar/",
    slug: "discover-comfort-and-convenience-at-hotel-the-suncity-bhubaneswar",
    date: "10 July 2024",
    title: "Discover Comfort and Convenience at Hotel The Suncity Bhubaneswar",
    category: "Stay",
    excerpt:
      "What to consider when choosing a practical hotel base for visits to the AIIMS Bhubaneswar area.",
    image: "/images/property/reception-arrival.jpg",
  },
  {
    path: "/2024/07/10/experience-comfort-and-fun-at-hotel-the-suncity-bhubaneswar/",
    slug: "experience-comfort-and-fun-at-hotel-the-suncity-bhubaneswar",
    date: "10 July 2024",
    title: "Experience Comfort and Fun at Hotel The Suncity Bhubaneswar",
    category: "Bhubaneswar",
    excerpt:
      "Planning a family stay while exploring attractions in and around south Bhubaneswar.",
    image: "/images/property/executive.jpg",
  },
  {
    path: "/2024/05/03/facts-figures-outlined-under-boutique-hotels-in-bhubaneswar/",
    slug: "facts-figures-outlined-under-boutique-hotels-in-bhubaneswar",
    date: "3 May 2024",
    title: "The Best Corporate Venue in Bhubaneswar for Your Event",
    category: "Meetings",
    excerpt:
      "A practical guide to matching a conference or meeting venue with the needs of your group.",
    image: "/images/property/conference.jpg",
  },
  {
    path: "/2024/03/28/why-is-display-of-art-for-hotels-in-bhubaneswar-so-significant/",
    slug: "why-is-display-of-art-for-hotels-in-bhubaneswar-so-significant",
    date: "28 March 2024",
    title: "Why Is the Display of Art in Bhubaneswar Hotels Significant?",
    category: "Design",
    excerpt:
      "How art, material and local references can give a hotel a more memorable sense of place.",
    image: "/images/property/corridor.jpg",
  },
  {
    path: "/2023/12/19/best-hotels-and-resorts-in-the-world/",
    slug: "best-hotels-and-resorts-in-the-world",
    date: "19 December 2023",
    title: "Bhubaneswar Travel Guide: Interesting Facts",
    category: "City guide",
    excerpt:
      "A short introduction to the heritage, living culture and architectural identity of Odisha’s capital.",
    image: "/images/property/reception-desk.jpg",
  },
] as const;
