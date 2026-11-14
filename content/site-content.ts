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
  photoNote: string;
  bookingName?: string;
  imageNote?: string;
  panorama?: { url: string; label: string };
};

// Category photographs are taken from the matching legacy page, never borrowed
// from another category. Unknown numerical specifications remain null in hotel-facts.
export const rooms: Room[] = [
  {
    slug: "suite-room",
    bookingName: "Executive Double Room",
    name: "Double Executive Room",
    href: "/booking/suite-room/",
    eyebrow: "Space to settle in",
    summary:
      "Warm timber, a double bed and a writing desk beside the window. A comfortable pause between days in the city.",
    introduction:
      "A window brings daylight across the timber headboard and warm-toned furnishings. There is a writing desk for the last email of the day and a double bed to return to afterwards. The original hotel photographs show the room and its bathroom, so you can take a closer look before you enquire.",
    image: "/images/property/executive.jpg",
    gallery: [
      "/images/property/executive.jpg",
      "/images/property/executive-perspective.jpg",
      "/images/property/executive-portrait.jpg",
      "/images/property/executive-desk.jpg",
      "/images/originals/bathrooms/double-executive-bathroom.jpg",
    ],
    features: ["Double bed", "Writing desk", "Private bathroom", "Daylight"],
    climate: "Air-conditioned",
    bed: "Double bed pictured",
    photoNote:
      "Explore the Executive room and its bathroom. Room layouts may vary; confirm your allocated room with reservations.",
  },
  {
    slug: "double-premium-rooms",
    bookingName: "Premium Double Room",
    name: "Double Premium Room",
    href: "/booking/double-premium-rooms/",
    eyebrow: "Rest, in warm tones",
    summary:
      "A double bed framed by timber and soft bedside light. An established category for your Bhubaneswar stay.",
    introduction:
      "The Premium room photograph shows a double bed, a timber headboard and bedside lighting, with the hotel’s familiar cream and walnut palette. Ask the reservations team to match the current configuration to your stay, whether you are travelling alone or together.",
    image: "/images/originals/rooms/double-premium-main.jpg",
    gallery: ["/images/originals/rooms/double-premium-main.jpg"],
    features: ["Double bed", "Bedside lighting", "Timber furnishings"],
    climate: "Confirm with reservations",
    bed: "Double bed pictured",
    photoNote:
      "Original photograph from the hotel’s Double Premium page. Further views are available on request.",
  },
  {
    slug: "double-superior-rooms",
    bookingName: "Superior Double Room",
    name: "Double Superior Room",
    href: "/booking/double-superior-rooms/",
    eyebrow: "A quiet return",
    summary:
      "A double bed, warm finishes and a place for your belongings. A straightforward base in Patrapada.",
    introduction:
      "The Superior room pairs a double bed with a wardrobe and a compact writing surface. Its original photographs show the layout from two angles. Air conditioning is visible in the room; ask reservations about the current rate, guest allowance and inclusions for your dates.",
    image: "/images/originals/rooms/double-superior-main.jpg",
    gallery: [
      "/images/originals/rooms/double-superior-main.jpg",
      "/images/originals/rooms/double-superior-alt.jpg",
    ],
    features: ["Double bed", "Wardrobe", "Writing surface", "Air conditioning"],
    climate: "Air-conditioned",
    bed: "Double bed pictured",
    photoNote: "Superior room photographs from the matching hotel room page.",
  },
  {
    slug: "non-ac-rooms",
    name: "Non-AC Room",
    href: "/booking/non-ac-rooms/",
    eyebrow: "Keep things simple",
    summary:
      "The essentials of a private stay, without air conditioning. Speak with the hotel about the room that suits you.",
    introduction:
      "The hotel’s Non-AC category offers a simple alternative for guests who do not require air conditioning. The photographs come from the hotel’s dedicated Non-AC page. Speak with the team about bedding, bathroom arrangements and suitability for your visit before reserving.",
    image: "/images/originals/rooms/non-ac-main.jpg",
    gallery: [
      "/images/originals/rooms/non-ac-main.jpg",
      "/images/originals/rooms/non-ac-alt.jpg",
    ],
    features: ["Private room", "Bed and linen", "No air conditioning"],
    climate: "Non-air-conditioned",
    bed: "Confirm bed configuration",
    photoNote:
      "Original Non-AC photographs. Room layouts may vary; confirm the allocated room with the hotel.",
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
      "Bring your wedding plans to the hotel’s events team. The Marriage Mandap is an established part of The Suncity’s offering, alongside banquet spaces and guest rooms. Share your rituals, dates and guest list to begin shaping the occasion together.",
    image: "/images/property/banquet-seating.jpg",
    gallery: [
      "/images/property/banquet-seating.jpg",
      "/images/property/banquet.jpg",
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
    image: "/images/property/banquet.jpg",
    gallery: [
      "/images/property/banquet.jpg",
      "/images/property/banquet-tables.jpg",
      "/images/property/banquet-seating.jpg",
      "/images/property/banquet-ceiling.jpg",
      "/images/property/banquet-table-detail.jpg",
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
      "The conference hall is one of the hotel’s established spaces for business gatherings. Start with the purpose of your event: a presentation, seminar, workshop or company meeting. The team can discuss a layout and quote around your requirements.",
    image: "/images/property/conference.jpg",
    gallery: [
      "/images/property/conference.jpg",
      "/images/property/conference-perspective.jpg",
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
    image: "/images/property/banquet-tables.jpg",
    gallery: [
      "/images/property/banquet-tables.jpg",
      "/images/property/banquet-table-detail.jpg",
      "/images/property/banquet-seating.jpg",
    ],
    highlights: ["Birthdays", "Anniversaries", "Family gatherings"],
    audience: "For personal milestones and private celebrations.",
    imageNote: "The hotel’s event spaces, photographed with banquet arrangements. Confirm the specific hall and layout with the team.",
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
    name: "Brothers Dhaba Restaurant",
    href: "/our-services/restaurant/",
    eyebrow: "The pleasure of a shared table",
    summary:
      "A meal, a conversation, a little time together. Dining at The Suncity.",
    introduction:
      "Brothers Dhaba is the restaurant named by the hotel. Whether you are staying with us or planning a meal with family, contact the team for the current menu, service times and table availability.",
    image: "/images/originals/branding/sun-emblem.jpg",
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
    title: "Room service",
    text: "Ask the hotel team about current in-room dining hours and availability.",
  },
  {
    title: "Housekeeping",
    text: "Guest-room housekeeping forms part of the hotel stay.",
  },
  {
    title: "Guest security",
    text: "The existing hotel website lists on-site security support.",
  },
  {
    title: "Parking",
    text: "Contact the hotel before arrival to confirm current parking arrangements.",
  },
  {
    title: "Laundry assistance",
    text: "Laundry is listed by the hotel; timings and charges should be confirmed.",
  },
  {
    title: "Local assistance",
    text: "The hotel team can help with directions and practical stay information.",
  },
];

export const attractions = [
  {
    name: "Khandagiri & Udayagiri Caves",
    text: "Historic rock-cut caves that form one of Bhubaneswar’s best-known heritage visits.",
  },
  {
    name: "Odisha State Museum",
    text: "Collections spanning archaeology, art, manuscripts and the cultural history of Odisha.",
  },
  {
    name: "Museum of Tribal Arts & Artefacts",
    text: "An introduction to the material culture and traditions of Odisha’s tribal communities.",
  },
  {
    name: "Pathani Samanta Planetarium",
    text: "A city institution centred on astronomy and public science education.",
  },
  {
    name: "Dhauli Shanti Stupa",
    text: "A peaceful landmark connected with the history of Kalinga and Emperor Ashoka.",
  },
  {
    name: "Bhubaneswar’s temple district",
    text: "Explore the architectural legacy that gives the capital its Temple City identity.",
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
    image: "/images/originals/branding/sun-emblem.jpg",
  },
] as const;
