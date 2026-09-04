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
  imageNote?: string;
};

export const rooms: Room[] = [
  {
    slug: "suite-room",
    name: "Double Executive Room",
    href: "/booking/suite-room/",
    eyebrow: "Executive comfort",
    summary: "A composed double room with warm timber details and an easy place to work or unwind.",
    introduction: "The Double Executive Room brings together a generous bed, a practical writing area and a private bathroom in the hotel’s familiar warm palette. It is a comfortable base for business visits, family travel and time in Bhubaneswar.",
    image: "/images/latest/room-lifestyle.webp",
    gallery: ["/images/enhanced/rooms/double-executive-main.webp", "/images/originals/rooms/double-executive-alt.jpg", "/images/originals/bathrooms/double-executive-bathroom.jpg"],
    features: ["Double bed", "Private bathroom", "Writing space", "Air conditioning"],
    imageNote: "Lifestyle image supplied for the new website; room-only gallery images show the current photographed room.",
  },
  {
    slug: "double-premium-rooms",
    name: "Double Premium Room",
    href: "/booking/double-premium-rooms/",
    eyebrow: "A little more room",
    summary: "A restful double-room category for guests who want a calm, well-appointed stay.",
    introduction: "Designed for an unhurried stay, the Double Premium Room is presented as one of the hotel’s established room categories. Live rates, exact room configuration and occupancy are confirmed through the hotel’s booking partner.",
    image: "/images/latest/04-executive-room.webp",
    gallery: ["/images/originals/rooms/double-executive-main.jpg", "/images/originals/rooms/double-superior-alt.jpg", "/images/latest/05-bathroom.webp"],
    features: ["Double bed", "Private bathroom", "Writing space", "Guest essentials"],
    imageNote: "Room imagery is representative. Confirm the exact category and configuration when booking.",
  },
  {
    slug: "double-superior-rooms",
    name: "Double Superior Room",
    href: "/booking/double-superior-rooms/",
    eyebrow: "Quietly comfortable",
    summary: "A bright room category balancing a comfortable bed with practical everyday details.",
    introduction: "The Double Superior Room is an established category for guests looking for a simple, comfortable stay in Patrapada. The hotel team can confirm current layouts, occupancy and live availability before arrival.",
    image: "/images/originals/rooms/double-superior-main.jpg",
    gallery: ["/images/originals/rooms/double-superior-alt.jpg", "/images/latest/04-executive-room.webp", "/images/latest/05-bathroom.webp"],
    features: ["Double bed", "Private bathroom", "Natural light", "Guest essentials"],
    imageNote: "Photographs are drawn from the hotel’s room collection; confirm the allocated room configuration when booking.",
  },
  {
    slug: "non-ac-rooms",
    name: "Non-AC Room",
    href: "/booking/non-ac-rooms/",
    eyebrow: "Straightforward value",
    summary: "A practical established room category for guests prioritising value and the essentials.",
    introduction: "The Non-AC Room keeps the stay straightforward. Because the legacy website contains conflicting size and occupancy details, the hotel’s booking team remains the source for the current configuration, price and availability.",
    image: "/images/latest/13-corridor.webp",
    gallery: ["/images/originals/rooms/double-executive-alt.jpg", "/images/latest/04-executive-room.webp", "/images/latest/05-bathroom.webp"],
    features: ["Private room", "Private bathroom", "Essential furnishings", "Direct booking support"],
    imageNote: "Supporting hotel imagery is shown while category-specific photography is being confirmed.",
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
    eyebrow: "Ceremonies, thoughtfully hosted",
    summary: "A dedicated setting for wedding rituals, family traditions and the moments around them.",
    introduction: "The hotel’s marriage mandap offering is planned around the ceremony itself: space for the key rituals, room for family to gather and the convenience of having the wider celebration under one address.",
    image: "/images/latest/wedding-lifestyle.webp",
    gallery: ["/images/latest/06-banquet-setup.webp", "/images/latest/08-wedding-couple.webp", "/images/latest/07-banquet-aisle.webp"],
    highlights: ["Wedding ceremonies", "Family rituals", "Reception coordination", "Guest-room access"],
    audience: "For wedding ceremonies, engagements and family celebrations.",
    imageNote: "Wedding imagery is styled marketing photography supplied for the new website.",
  },
  {
    slug: "banquet-hall-bhubaneswar",
    name: "Banquet Hall",
    href: "/our-services/banquet-hall-bhubaneswar/",
    eyebrow: "The grand gathering",
    summary: "A flexible indoor hall for wedding receptions, milestone occasions and social events.",
    introduction: "Warm timber, patterned ceiling light and a generous central floor give the banquet hall a distinctive setting for celebrations. Décor, seating and event flow can be discussed with the hotel around the occasion you are planning.",
    image: "/images/latest/banquet-grand.webp",
    gallery: ["/images/latest/wedding-lifestyle.webp", "/images/latest/09-banquet-dining-setup.webp", "/images/originals/banquet/banquet-seating.jpg"],
    highlights: ["Wedding receptions", "Social celebrations", "Flexible seating", "Indoor comfort"],
    audience: "For receptions, engagements, anniversaries and larger family occasions.",
    imageNote: "Hero and first gallery image are styled marketing photographs based on the event offering.",
  },
  {
    slug: "conference-hall-bhubaneswar",
    name: "Conference Hall",
    href: "/our-services/conference-hall-bhubaneswar/",
    eyebrow: "Business, brought together",
    summary: "A professional event setting for presentations, seminars and company gatherings.",
    introduction: "The conference hall can be arranged around presentations, collaborative sessions or formal company events. Its warm interior keeps business occasions polished without feeling anonymous.",
    image: "/images/latest/conference-lifestyle.webp",
    gallery: ["/images/latest/10-conference-room.webp", "/images/originals/banquet/conference-hall.jpg", "/images/latest/reception-empty.webp"],
    highlights: ["Presentations", "Seminars", "Team gatherings", "Custom layouts"],
    audience: "For conferences, seminars, workshops and company occasions.",
    imageNote: "Hero image is styled marketing photography; venue layout is finalised with the hotel.",
  },
  {
    slug: "party-hall",
    name: "Party Hall",
    href: "/our-services/party-hall/",
    eyebrow: "Your occasion, your way",
    summary: "An adaptable setting for birthdays, anniversaries and lively social gatherings.",
    introduction: "The party hall gives families and hosts a dedicated indoor space to make their own. Discuss the guest list, seating style and celebration format with the hotel team before finalising the plan.",
    image: "/images/originals/banquet/party-hall.jpg",
    gallery: ["/images/latest/09-banquet-dining-setup.webp", "/images/originals/banquet/banquet-tables.jpg", "/images/latest/12-food-detail.webp"],
    highlights: ["Birthdays", "Anniversaries", "Family functions", "Social gatherings"],
    audience: "For birthdays, anniversaries, reunions and private celebrations.",
  },
  {
    slug: "meeting-rooms",
    name: "Meeting Rooms",
    href: "/our-services/meeting-rooms/",
    eyebrow: "Smaller rooms, sharper focus",
    summary: "Focused rooms for board-style discussions, interviews and private working sessions.",
    introduction: "For occasions that do not need a full conference hall, the meeting-room offering provides a more focused environment. The hotel can recommend a room and layout after understanding your group and presentation needs.",
    image: "/images/latest/10-conference-room.webp",
    gallery: ["/images/originals/banquet/conference-hall.jpg", "/images/latest/conference-lifestyle.webp", "/images/latest/reception-empty.webp"],
    highlights: ["Board meetings", "Interviews", "Presentations", "Working sessions"],
    audience: "For smaller business groups and private discussions.",
  },
  {
    slug: "restaurant",
    name: "Brothers Dhaba Restaurant",
    href: "/our-services/restaurant/",
    eyebrow: "Food for the table",
    summary: "The hotel’s in-house restaurant for resident guests, families and event dining.",
    introduction: "Brothers Dhaba is the restaurant named on the hotel’s existing website. The dining experience supports everyday meals as well as the wider rhythm of stays and celebrations at The Suncity.",
    image: "/images/latest/11-family-dining.webp",
    gallery: ["/images/latest/12-food-detail.webp", "/images/latest/09-banquet-dining-setup.webp", "/images/latest/arrival-reception.webp"],
    highlights: ["Hotel dining", "Family meals", "Event dining", "Group enquiries"],
    audience: "For hotel guests, family meals and celebration dining.",
    imageNote: "Dining images are supplied marketing photography; menus and service times should be confirmed directly.",
  },
];

export const guestServices = [
  { title: "Room service", text: "Ask the hotel team about current in-room dining hours and availability." },
  { title: "Housekeeping", text: "Guest-room housekeeping forms part of the hotel stay." },
  { title: "Guest security", text: "The existing hotel website lists on-site security support." },
  { title: "Parking", text: "Contact the hotel before arrival to confirm current parking arrangements." },
  { title: "Laundry assistance", text: "Laundry is listed by the hotel; timings and charges should be confirmed." },
  { title: "Local assistance", text: "The hotel team can help with directions and practical stay information." },
];

export const attractions = [
  { name: "Khandagiri & Udayagiri Caves", text: "Historic rock-cut caves that form one of Bhubaneswar’s best-known heritage visits." },
  { name: "Odisha State Museum", text: "Collections spanning archaeology, art, manuscripts and the cultural history of Odisha." },
  { name: "Museum of Tribal Arts & Artefacts", text: "An introduction to the material culture and traditions of Odisha’s tribal communities." },
  { name: "Pathani Samanta Planetarium", text: "A city institution centred on astronomy and public science education." },
  { name: "Dhauli Shanti Stupa", text: "A peaceful landmark connected with the history of Kalinga and Emperor Ashoka." },
  { name: "Bhubaneswar’s temple district", text: "Explore the architectural legacy that gives the capital its Temple City identity." },
];

export const localPages = {
  "hotel-near-aiims-bhubaneswar": {
    title: "Hotel Near AIIMS Bhubaneswar",
    eyebrow: "A practical Patrapada base",
    description: "A comfortable hotel option in Patrapada for patients, families, medical professionals and other visitors travelling to the AIIMS Bhubaneswar area.",
    intent: "AIIMS Bhubaneswar",
    image: "/images/latest/arrival-reception.webp",
  },
  "hotel-near-khandagiri-bhubaneswar": {
    title: "Hotel Near Khandagiri, Bhubaneswar",
    eyebrow: "Stay close to south Bhubaneswar",
    description: "Stay in Patrapada with straightforward access towards Khandagiri and the wider south Bhubaneswar area, whether the visit is for work, family or leisure.",
    intent: "Khandagiri",
    image: "/images/latest/exterior-secondary.webp",
  },
  "hotel-near-near-near-wonderla-bhubaneswar": {
    title: "Hotel Near Wonderla Bhubaneswar",
    eyebrow: "A family-friendly city base",
    description: "Combine a comfortable hotel stay in Patrapada with a family visit towards Wonderla Bhubaneswar. Confirm current travel time with maps before setting out.",
    intent: "Wonderla Bhubaneswar",
    image: "/images/latest/room-lifestyle.webp",
  },
  "hotel-near-near-soa-university-bhubaneswar": {
    title: "Hotel Near SOA University, Bhubaneswar",
    eyebrow: "For campus visits and family stays",
    description: "A Patrapada hotel for families, guests and professionals travelling to the SOA University area and nearby parts of Bhubaneswar.",
    intent: "SOA University",
    image: "/images/latest/reception-empty.webp",
  },
} as const;

export const posts = [
  {
    path: "/2024/07/10/discover-comfort-and-convenience-at-hotel-the-suncity-bhubaneswar/",
    slug: "discover-comfort-and-convenience-at-hotel-the-suncity-bhubaneswar",
    date: "10 July 2024",
    title: "Discover Comfort and Convenience at Hotel The Suncity Bhubaneswar",
    category: "Stay",
    excerpt: "What to consider when choosing a practical hotel base for visits to the AIIMS Bhubaneswar area.",
    image: "/images/latest/arrival-reception.webp",
  },
  {
    path: "/2024/07/10/experience-comfort-and-fun-at-hotel-the-suncity-bhubaneswar/",
    slug: "experience-comfort-and-fun-at-hotel-the-suncity-bhubaneswar",
    date: "10 July 2024",
    title: "Experience Comfort and Fun at Hotel The Suncity Bhubaneswar",
    category: "Bhubaneswar",
    excerpt: "Planning a family stay while exploring attractions in and around south Bhubaneswar.",
    image: "/images/latest/room-lifestyle.webp",
  },
  {
    path: "/2024/05/03/facts-figures-outlined-under-boutique-hotels-in-bhubaneswar/",
    slug: "facts-figures-outlined-under-boutique-hotels-in-bhubaneswar",
    date: "3 May 2024",
    title: "The Best Corporate Venue in Bhubaneswar for Your Event",
    category: "Meetings",
    excerpt: "A practical guide to matching a conference or meeting venue with the needs of your group.",
    image: "/images/latest/conference-lifestyle.webp",
  },
  {
    path: "/2024/03/28/why-is-display-of-art-for-hotels-in-bhubaneswar-so-significant/",
    slug: "why-is-display-of-art-for-hotels-in-bhubaneswar-so-significant",
    date: "28 March 2024",
    title: "Why Is the Display of Art in Bhubaneswar Hotels Significant?",
    category: "Design",
    excerpt: "How art, material and local references can give a hotel a more memorable sense of place.",
    image: "/images/latest/buddha-stairwell.webp",
  },
  {
    path: "/2023/12/19/best-hotels-and-resorts-in-the-world/",
    slug: "best-hotels-and-resorts-in-the-world",
    date: "19 December 2023",
    title: "Bhubaneswar Travel Guide: Interesting Facts",
    category: "City guide",
    excerpt: "A short introduction to the heritage, living culture and architectural identity of Odisha’s capital.",
    image: "/images/latest/14-buddha-art-detail.webp",
  },
] as const;
