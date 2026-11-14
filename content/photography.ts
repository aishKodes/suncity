import suppliedPhotos from "./property-photography.json";

export type HotelPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  category: "Hotel" | "Rooms" | "Gatherings";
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
      alt: "Double Executive Room with a double bed, writing desk and window",
      caption: "Double Executive Room / A little space to yourself",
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
      alt: "Alternative view of the Double Executive Room",
      caption: "Double Executive Room / Another perspective",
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
      alt: "Double Premium Room with a timber headboard and double bed",
      caption: "Double Premium Room / Original hotel photograph",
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
      alt: "Double Superior Room with a double bed and wardrobe",
      caption: "Double Superior Room / A quiet return",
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
      alt: "A second view of the Double Superior Room",
      caption: "Double Superior Room / Another view",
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
      caption: "Non-AC Room / The essentials",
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
      caption: "Non-AC Room / Layouts may vary",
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

/** Curated owner-supplied shoot, supplemented where a category still needs its legacy source. */
export const propertyPhotos: HotelPhoto[] = [
  ...(suppliedPhotos as HotelPhoto[]),
  ...legacyPhotos.filter((item) =>
    [
      "premium", "superior", "superior-alt", "non-ac", "non-ac-alt",
      "executive-bathroom", "emblem",
    ].includes(item.id),
  ),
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

export type HeroScene = {
  photo: HotelPhoto;
  label: string;
  title: string;
  italic: string;
  description: string;
  href: string;
  action: string;
};
export const heroScenes: HeroScene[] = [
  {
    photo: photoById("reception"),
    label: "01 / An invitation to arrive",
    title: "The art of",
    italic: "arriving.",
    description: "A little warmth. A little pause. Your place in Bhubaneswar.",
    href: "/rooms/",
    action: "Find your room",
  },
  {
    photo: photoById("executive"),
    label: "02 / A quieter rhythm",
    title: "Slow down.",
    italic: "Settle in.",
    description: "Warm timber, soft light and a room to return to.",
    href: "/booking/suite-room/",
    action: "Explore the Executive",
  },
  {
    photo: photoById("banquet"),
    label: "03 / A reason to come together",
    title: "Your people.",
    italic: "Your occasion.",
    description: "A shared table. A celebration. A memory in the making.",
    href: "/our-services/banquet-hall-bhubaneswar/",
    action: "Picture your occasion",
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
  "banquet",
  "banquet-seating",
  "banquet-tables",
].map(photoById);

/** Valid Next.js optimizer widths; original files remain the maximum native source. */
export function thumbnailUrl(item: HotelPhoto) {
  return (
    item.thumbnail ||
    `/_next/image/?url=${encodeURIComponent(item.src)}&w=256&q=75`
  );
}
