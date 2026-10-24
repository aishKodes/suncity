export type MediaItem = {
  id: string;
  original: string;
  enhanced?: string;
  category:
    | "exterior"
    | "reception"
    | "room"
    | "bathroom"
    | "banquet"
    | "wedding"
    | "dining"
    | "architecture"
    | "branding";
  roomType?: "executive" | "superior" | "premium" | "non-ac";
  alt: string;
  factual: boolean;
  enhancement?: "factual-retouch" | "marketing-staging";
  focalPoint: { x: number; y: number };
  preferredAspectRatios: string[];
  suitableFor: string[];
  source: string;
};

export const mediaManifest: MediaItem[] = [
  {
    id: "premium-original",
    original: "/images/originals/rooms/double-premium-main.jpg",
    category: "room",
    roomType: "premium",
    alt: "Double Premium Room from the hotel’s matching category page",
    factual: true,
    focalPoint: { x: 0.5, y: 0.5 },
    preferredAspectRatios: ["3:2"],
    suitableFor: ["rooms", "room-detail"],
    source:
      "https://hotelthesuncity.com/wp-content/uploads/2023/02/double-premium-rooms-1.jpg — 450×300; keep in a modest frame.",
  },
  {
    id: "non-ac-original",
    original: "/images/originals/rooms/non-ac-main.jpg",
    category: "room",
    roomType: "non-ac",
    alt: "Bed and linen in the Non-AC category",
    factual: true,
    focalPoint: { x: 0.5, y: 0.5 },
    preferredAspectRatios: ["1.89:1", "4:3"],
    suitableFor: ["rooms", "room-detail"],
    source:
      "https://hotelthesuncity.com/wp-content/uploads/2024/05/nonac-room.jpg",
  },
  {
    id: "non-ac-original-alt",
    original: "/images/originals/rooms/non-ac-alt.jpg",
    category: "room",
    roomType: "non-ac",
    alt: "Alternative view from the hotel’s Non-AC page",
    factual: true,
    focalPoint: { x: 0.5, y: 0.5 },
    preferredAspectRatios: ["4:3"],
    suitableFor: ["room-detail"],
    source:
      "https://hotelthesuncity.com/wp-content/uploads/2024/05/non-ac-room-500x360.jpg",
  },
  {
    id: "hotel-exterior-dusk",
    original: "/images/originals/exterior/hotel-suncity-exterior.jpg",
    enhanced: "/images/enhanced/exterior/hero-dusk.webp",
    category: "exterior",
    alt: "Hotel The Suncity exterior in Patrapada, Bhubaneswar at dusk",
    factual: true,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.54, y: 0.46 },
    preferredAspectRatios: ["16:9", "4:5"],
    suitableFor: ["homepage", "og", "closing-cta"],
    source:
      "Recovered from the existing hotel website; perspective, light and street clutter enhanced.",
  },
  {
    id: "double-executive-main",
    original: "/images/originals/rooms/double-executive-main.jpg",
    enhanced: "/images/enhanced/rooms/double-executive-main.webp",
    category: "room",
    roomType: "executive",
    alt: "Double Executive Room at Hotel The Suncity Bhubaneswar",
    factual: true,
    enhancement: "factual-retouch",
    focalPoint: { x: 0.48, y: 0.52 },
    preferredAspectRatios: ["4:3", "16:9", "4:5"],
    suitableFor: ["homepage", "rooms", "room-detail"],
    source: "Recovered from the existing hotel website; factual retouch only.",
  },
  {
    id: "double-executive-bathroom",
    original: "/images/originals/bathrooms/double-executive-bathroom.jpg",
    category: "bathroom",
    roomType: "executive",
    alt: "Private bathroom photographed at Hotel The Suncity Bhubaneswar",
    factual: true,
    focalPoint: { x: 0.52, y: 0.5 },
    preferredAspectRatios: ["3:2", "4:5"],
    suitableFor: ["room-detail"],
    source: "Recovered from the existing hotel website.",
  },
  {
    id: "reception-wide",
    original: "/images/originals/reception/reception-wide.jpg",
    category: "reception",
    alt: "Reception and lounge at Hotel The Suncity Bhubaneswar",
    factual: true,
    focalPoint: { x: 0.55, y: 0.5 },
    preferredAspectRatios: ["3:2", "16:9"],
    suitableFor: ["homepage", "about"],
    source: "Recovered from the existing hotel website.",
  },
  {
    id: "sun-emblem",
    original: "/images/originals/branding/sun-emblem.jpg",
    category: "branding",
    alt: "Metal sun emblem inside Hotel The Suncity",
    factual: true,
    focalPoint: { x: 0.5, y: 0.5 },
    preferredAspectRatios: ["3:2", "1:1"],
    suitableFor: ["homepage", "about", "details"],
    source: "Recovered from the existing hotel website.",
  },
  {
    id: "corridor-wide",
    original: "/images/originals/architecture/corridor-wide.jpg",
    category: "architecture",
    alt: "Walnut and cream interior corridor at Hotel The Suncity",
    factual: true,
    focalPoint: { x: 0.5, y: 0.5 },
    preferredAspectRatios: ["16:9", "3:2"],
    suitableFor: ["homepage", "details", "events"],
    source: "Recovered from the existing hotel website.",
  },
  {
    id: "banquet-wedding-setup",
    original: "/images/originals/banquet/banquet-wide.jpg",
    enhanced: "/images/enhanced/banquet/wedding-reception-setup.webp",
    category: "banquet",
    alt: "Hotel The Suncity banquet hall shown with a styled wedding reception setup",
    factual: true,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.5, y: 0.52 },
    preferredAspectRatios: ["3:2", "16:9", "4:5"],
    suitableFor: ["homepage", "weddings", "banquet"],
    source:
      "Staged visualisation based on the actual banquet hall photograph; fixed architecture retained.",
  },
  {
    id: "banquet-seating",
    original: "/images/originals/banquet/banquet-seating.jpg",
    category: "banquet",
    alt: "Seated event layout in the Hotel The Suncity banquet hall",
    factual: true,
    focalPoint: { x: 0.48, y: 0.5 },
    preferredAspectRatios: ["3:2", "16:9"],
    suitableFor: ["weddings", "banquet"],
    source: "Recovered from the existing hotel website.",
  },
  {
    id: "party-hall",
    original: "/images/originals/banquet/party-hall.jpg",
    category: "banquet",
    alt: "Party hall seating layout at Hotel The Suncity Bhubaneswar",
    factual: true,
    focalPoint: { x: 0.5, y: 0.52 },
    preferredAspectRatios: ["3:2", "16:9"],
    suitableFor: ["events", "party-hall"],
    source: "Recovered from the existing hotel website.",
  },
  {
    id: "conference-hall",
    original: "/images/originals/banquet/conference-hall.jpg",
    category: "banquet",
    alt: "Conference and meeting space at Hotel The Suncity Bhubaneswar",
    factual: true,
    focalPoint: { x: 0.52, y: 0.5 },
    preferredAspectRatios: ["3:2", "16:9"],
    suitableFor: ["events", "conference"],
    source: "Recovered from the existing hotel website.",
  },
  {
    id: "campaign-exterior-dusk",
    original: "/images/latest/hero-exterior.webp",
    category: "exterior",
    alt: "Hotel The Suncity campaign exterior at dusk",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.5, y: 0.56 },
    preferredAspectRatios: ["16:9", "4:5"],
    suitableFor: ["homepage", "og"],
    source:
      "New supplied campaign artwork; labelled as a campaign image where presented.",
  },
  {
    id: "campaign-reception-welcome",
    original: "/images/latest/arrival-reception.webp",
    category: "reception",
    alt: "Warm reception welcome at Hotel The Suncity",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.52, y: 0.5 },
    preferredAspectRatios: ["16:9", "4:3", "4:5"],
    suitableFor: ["homepage", "about", "contact"],
    source: "New supplied campaign artwork.",
  },
  {
    id: "campaign-room-lifestyle",
    original: "/images/latest/room-lifestyle.webp",
    category: "room",
    alt: "Hotel room lifestyle scene supplied for Hotel The Suncity",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.55, y: 0.5 },
    preferredAspectRatios: ["16:9", "4:3", "4:5"],
    suitableFor: ["homepage", "rooms", "room-detail"],
    source:
      "New supplied lifestyle artwork; factual room photography is shown alongside it.",
  },
  {
    id: "campaign-wedding",
    original: "/images/latest/wedding-lifestyle.webp",
    category: "wedding",
    alt: "Styled wedding celebration at Hotel The Suncity",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.52, y: 0.5 },
    preferredAspectRatios: ["16:9", "4:5"],
    suitableFor: ["homepage", "weddings", "banquet"],
    source: "New supplied wedding campaign artwork.",
  },
  {
    id: "campaign-banquet-grand",
    original: "/images/latest/banquet-grand.webp",
    category: "banquet",
    alt: "Grand styled banquet setting at Hotel The Suncity",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.5, y: 0.52 },
    preferredAspectRatios: ["16:9", "4:3", "4:5"],
    suitableFor: ["homepage", "services", "banquet"],
    source: "New supplied event campaign artwork.",
  },
  {
    id: "campaign-conference",
    original: "/images/latest/conference-lifestyle.webp",
    category: "banquet",
    alt: "Styled conference gathering at Hotel The Suncity",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.5, y: 0.5 },
    preferredAspectRatios: ["16:9", "4:3"],
    suitableFor: ["homepage", "conference", "meeting-rooms"],
    source: "New supplied business-event campaign artwork.",
  },
  {
    id: "campaign-dining",
    original: "/images/latest/11-family-dining.webp",
    category: "dining",
    alt: "Family dining scene supplied for Hotel The Suncity",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.5, y: 0.48 },
    preferredAspectRatios: ["4:5", "4:3"],
    suitableFor: ["homepage", "restaurant", "gallery"],
    source:
      "New supplied dining campaign artwork; current menu and times require confirmation.",
  },
  {
    id: "campaign-buddha-stairwell",
    original: "/images/latest/buddha-stairwell.webp",
    category: "architecture",
    alt: "Buddha artwork and warm staircase detail at Hotel The Suncity",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.5, y: 0.52 },
    preferredAspectRatios: ["16:9", "4:5"],
    suitableFor: ["homepage", "about", "gallery"],
    source: "New supplied architectural campaign artwork.",
  },
  {
    id: "campaign-corridor",
    original: "/images/latest/13-corridor.webp",
    category: "architecture",
    alt: "Warm hotel corridor detail",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.5, y: 0.5 },
    preferredAspectRatios: ["4:5", "1:1"],
    suitableFor: ["homepage", "gallery"],
    source: "New supplied architectural campaign artwork.",
  },
  {
    id: "campaign-sun-emblem",
    original: "/images/latest/sun-emblem.webp",
    category: "branding",
    alt: "The Suncity sun emblem campaign detail",
    factual: false,
    enhancement: "marketing-staging",
    focalPoint: { x: 0.5, y: 0.5 },
    preferredAspectRatios: ["1:1", "4:5"],
    suitableFor: ["homepage", "about", "gallery"],
    source: "New supplied brand-detail campaign artwork.",
  },
];

export const mediaById = Object.fromEntries(
  mediaManifest.map((item) => [item.id, item]),
) as Record<string, MediaItem>;

export const mediaSrc = (id: string) => {
  const item = mediaById[id];
  if (!item) throw new Error(`Unknown media id: ${id}`);
  if (!item.factual)
    throw new Error(
      `Campaign media is archived and is not eligible for property presentation: ${id}`,
    );
  // Generated derivatives are archived for provenance, never chosen by default.
  return item.original;
};
