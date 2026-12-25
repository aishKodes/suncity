import managementSelection from "./management-photography.json";
import suppliedPhotos from "./property-photography.json";
import expandedPhotos from "./expanded-photography.json";
import guestSelection from "./guest-photography.json";

export type HotelPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  category: "Hotel" | "Rooms" | "Gatherings" | "Guests";
  roomCategory?: string;
  focal: { x: number; y: number };
  mobileFocal?: { x: number; y: number };
  mobileSrc?: string;
  order: number;
  source: string;
  thumbnail?: string;
};

const original = "/images/originals/";
const hotelSite = "https://hotelthesuncity.com/";
type PhotoInput = Omit<HotelPhoto, "focal" | "order" | "source"> & {
  focal?: HotelPhoto["focal"];
  source?: string;
};
const photo = (data: PhotoInput, order: number): HotelPhoto => ({
  focal: { x: 50, y: 50 },
  source: hotelSite + "gallery/",
  ...data,
  order,
});

/** Legacy sources remain available for existing references and public image URLs. */
const legacyPhotos: HotelPhoto[] = [
  photo(
    {
      id: "reception",
      src: original + "reception/reception-wide.jpg",
      alt: "Reception and lounge at Hotel The Suncity",
      caption: "The first welcome / Reception",
      width: 1900,
      height: 1267,
      category: "Hotel",
      focal: { x: 56, y: 52 },
      mobileFocal: { x: 55, y: 50 },
    },
    1,
  ),
  photo(
    {
      id: "executive",
      src: original + "rooms/double-executive-main.jpg",
      alt: "Executive AC Room with a double bed, writing desk and window",
      caption: "Executive AC Room / A little space to yourself",
      width: 1024,
      height: 683,
      category: "Rooms",
      roomCategory: "suite-room",
      focal: { x: 47, y: 56 },
      source: hotelSite + "booking/suite-room/",
    },
    2,
  ),
  photo(
    {
      id: "executive-alt",
      src: original + "rooms/double-executive-alt.jpg",
      alt: "Alternative view of the Executive AC Room",
      caption: "Executive AC Room / Another perspective",
      width: 450,
      height: 300,
      category: "Rooms",
      roomCategory: "suite-room",
      source: hotelSite + "booking/suite-room/",
    },
    3,
  ),
  photo(
    {
      id: "executive-bathroom",
      src: original + "bathrooms/double-executive-bathroom.jpg",
      alt: "The private bathroom photographed for the Executive room",
      caption: "Executive room / The bathroom",
      width: 1600,
      height: 1066,
      category: "Rooms",
      roomCategory: "suite-room",
      source: hotelSite + "booking/suite-room/",
    },
    4,
  ),
  photo(
    {
      id: "premium",
      src: original + "rooms/double-premium-main.jpg",
      alt: "Premium AC Room with a timber headboard and double bed",
      caption: "Premium AC Room / Original hotel photograph",
      width: 450,
      height: 300,
      category: "Rooms",
      roomCategory: "double-premium-rooms",
      source: hotelSite + "booking/double-premium-rooms/",
    },
    5,
  ),
  photo(
    {
      id: "superior",
      src: original + "rooms/double-superior-main.jpg",
      alt: "Superior AC Room with a double bed and wardrobe",
      caption: "Superior AC Room / A quiet return",
      width: 1600,
      height: 1066,
      category: "Rooms",
      roomCategory: "double-superior-rooms",
      focal: { x: 54, y: 52 },
      source: hotelSite + "booking/double-superior-rooms/",
    },
    6,
  ),
  photo(
    {
      id: "superior-alt",
      src: original + "rooms/double-superior-alt.jpg",
      alt: "A second view of the Superior AC Room",
      caption: "Superior AC Room / Another view",
      width: 420,
      height: 280,
      category: "Rooms",
      roomCategory: "double-superior-rooms",
      source: hotelSite + "booking/double-superior-rooms/",
    },
    7,
  ),
  photo(
    {
      id: "non-ac",
      src: original + "rooms/non-ac-main.jpg",
      alt: "Bed and linen in the hotel’s Non-AC room category",
      caption: "Standard Non-AC Room / The essentials",
      width: 1102,
      height: 582,
      category: "Rooms",
      roomCategory: "non-ac-rooms",
      source: hotelSite + "booking/non-ac-rooms/",
    },
    8,
  ),
  photo(
    {
      id: "non-ac-alt",
      src: original + "rooms/non-ac-alt.jpg",
      alt: "Alternative room view from the Non-AC category page",
      caption: "Standard Non-AC Room / Layouts may vary",
      width: 500,
      height: 360,
      category: "Rooms",
      roomCategory: "non-ac-rooms",
      source: hotelSite + "booking/non-ac-rooms/",
    },
    9,
  ),
  photo(
    {
      id: "banquet",
      src: original + "banquet/banquet-wide.jpg",
      alt: "The Suncity banquet hall with timber ceilings and event seating",
      caption: "The banquet hall / Room for an occasion",
      width: 1000,
      height: 667,
      category: "Gatherings",
      focal: { x: 50, y: 55 },
      source: hotelSite + "our-services/banquet-hall-bhubaneswar/",
    },
    10,
  ),
  photo(
    {
      id: "banquet-tables",
      src: original + "banquet/banquet-tables.jpg",
      alt: "A table arrangement photographed in the hotel’s event spaces",
      caption: "An event arrangement / Tables and gathering space",
      width: 720,
      height: 480,
      category: "Gatherings",
    },
    11,
  ),
  photo(
    {
      id: "banquet-seating",
      src: original + "banquet/banquet-seating.jpg",
      alt: "Seated event arrangement at Hotel The Suncity",
      caption: "A gathering, arranged / Original hotel photograph",
      width: 1000,
      height: 667,
      category: "Gatherings",
      source: hotelSite + "our-services/banquet-hall-bhubaneswar/",
    },
    12,
  ),
  photo(
    {
      id: "conference",
      src: original + "banquet/conference-hall.jpg",
      alt: "The hotel’s photographed conference and gathering space",
      caption: "Conference space / A place for ideas",
      width: 920,
      height: 613,
      category: "Gatherings",
      source: hotelSite + "our-services/conference-hall-bhubaneswar/",
    },
    13,
  ),
  photo(
    {
      id: "party",
      src: original + "banquet/party-hall.jpg",
      alt: "Party hall space photographed at Hotel The Suncity",
      caption: "The party hall / A reason to come together",
      width: 920,
      height: 613,
      category: "Gatherings",
      source: hotelSite + "our-services/party-hall/",
    },
    14,
  ),
  photo(
    {
      id: "corridor",
      src: original + "architecture/corridor-wide.jpg",
      alt: "Timber and cream tones along an interior corridor",
      caption: "Between the moments / An interior passage",
      width: 1900,
      height: 968,
      category: "Hotel",
      focal: { x: 52, y: 50 },
      mobileFocal: { x: 52, y: 50 },
    },
    15,
  ),
  photo(
    {
      id: "emblem",
      src: original + "branding/sun-emblem.jpg",
      alt: "The sculptural sun emblem at the hotel’s reception",
      caption: "A familiar warmth / The Suncity emblem",
      width: 1900,
      height: 1099,
      category: "Hotel",
      focal: { x: 52, y: 49 },
      mobileFocal: { x: 50, y: 48 },
    },
    16,
  ),
  photo(
    {
      id: "exterior",
      src: original + "exterior/hotel-suncity-exterior.jpg",
      alt: "Hotel The Suncity exterior and illuminated sign in Patrapada",
      caption: "Your Patrapada address / The hotel exterior",
      width: 695,
      height: 600,
      category: "Hotel",
      focal: { x: 50, y: 45 },
    },
    17,
  ),
];

// Keep old files reachable at their indexed URLs. Only show the supplied shoot,
// corroborated room originals and the manager's supplementary room views.
const managementPhotos: HotelPhoto[] = [
  photo(
    {
      id: "standard-non-ac",
      category: "Rooms",
      roomCategory: "non-ac-rooms",
      src: "/images/rooms/standard-non-ac.webp",
      width: 853,
      height: 550,
      source: "Hotel management / STANDARD NON AC.jpg",
      alt: "Standard Non-AC Room with a ceiling fan, a TV and seating by the window",
      caption: "Standard Non-AC Room / Window seating",
    },
    90,
  ),
  photo(
    {
      id: "premium-bed",
      category: "Rooms",
      roomCategory: "double-premium-rooms",
      src: "/images/rooms/premium-bed.webp",
      width: 2560,
      height: 1707,
      source: "Hotel management / 2R7A5326.jpg",
      alt: "Folded swan towels and bedside lighting in the Premium AC Room",
      caption: "Premium AC Room / Bedside details",
    },
    91,
  ),
];

const excluded = new Set([
  "banquet",
  "banquet-seating",
  "banquet-tables",
  "banquet-table-detail",
  "banquet-ceiling",
  "executive-perspective",
  "exterior-daylight",
  "banquet-evening",
  "banquet-lighting",
  "banquet-perspectives",
  "event-hall-empty",
  "banquet-evening-table",
  "non-ac-restored",
  "executive-bathroom-restored",
  "room-writing-desk",
  "room-portrait-legacy",
  "reception-front-legacy",
  "corridor-legacy-portrait",
  "reception-legacy-daylight",
  "emblem-restored",
  "brand-wall",
  "reception-daylight",
  "stairwell-daylight",
]);
const currentPhotos = [
  ...suppliedPhotos,
  ...expandedPhotos,
  ...managementSelection,
  ...managementPhotos,
].filter(({ id }) => !excluded.has(id)) as HotelPhoto[];
const openingOrder = [
  "executive",
  "reception-window-seating",
  "banquet-at-the-table",
  "premium-restored",
  "corridor-portrait",
  "standard-non-ac",
  "conference-last-row",
  "superior-restored",
  "staircase-mural",
  "exterior-evening-front",
  "premium-bed",
  "banquet-hall-perspective",
  "room-turned-down",
  "banquet-arrival",
  "lounge-windows",
  "banquet-dividing-mirror",
  "room-corner-portrait",
  "banquet-by-window",
];
export const guestPhotos = guestSelection as HotelPhoto[];
export const propertyPhotos: HotelPhoto[] = [
  ...openingOrder.map((id) => currentPhotos.find((item) => item.id === id)!),
  ...currentPhotos.filter((item) => !openingOrder.includes(item.id)),
  ...guestPhotos,
];

export function photoById(id: string): HotelPhoto {
  const result =
    propertyPhotos.find((item) => item.id === id) ||
    legacyPhotos.find((item) => item.id === id);
  if (!result) throw new Error(`Unknown verified photo: ${id}`);
  return result;
}

export function photoFor(src: string): HotelPhoto {
  const result =
    propertyPhotos.find((item) => item.src === src) ||
    legacyPhotos.find((item) => item.src === src);
  if (!result)
    throw new Error(
      `Unverified image is not eligible for a property gallery: ${src}`,
    );
  return result;
}

export function photosFor(sources: readonly string[]) {
  return sources.map(photoFor);
}

export const heroScenes = [
  {
    photo: photoById("executive"),
    label: "Executive AC Room",
    href: "/rooms/",
    action: "Explore rooms",
  },
  {
    photo: photoById("reception"),
    label: "Reception & lounge",
    href: "/about-us/",
    action: "Discover the hotel",
  },
  {
    photo: photoById("banquet-at-the-table"),
    label: "Banquet hall",
    href: "/our-services/banquet-hall-bhubaneswar/",
    action: "Plan a celebration",
  },
];
export const lookbookPhotos = [
  "lounge",
  "corridor-portrait",
  "reception-desk",
  "stairwell",
  "arrival-passage",
  "exterior",
].map(photoById);
export const banquetPhotos = [
  "banquet-hall-perspective",
  "banquet-aisle",
  "banquet-corner-tables",
].map(photoById);

/** Valid Next.js optimizer widths; original files remain the maximum native source. */
export function thumbnailUrl(item: HotelPhoto) {
  return (
    item.thumbnail ||
    `/_next/image/?url=${encodeURIComponent(item.src)}&w=256&q=75`
  );
}
