import { hotelFacts } from "./hotel-facts";

export const rooms = [
  {
    id: "executive",
    name: hotelFacts.rooms.executive.name,
    href: hotelFacts.rooms.executive.legacyUrl,
    eyebrow: "A calm base in Bhubaneswar",
    description: "A warm, practical room shaped around a generous double bed, a private bathroom and space to settle in after a day in the city.",
    mediaId: "double-executive-main",
    amenities: ["Double bed", "Private bathroom", "Writing desk", "Window with daylight"],
  },
  {
    id: "premium",
    name: hotelFacts.rooms.premium.name,
    href: hotelFacts.rooms.premium.legacyUrl,
    description: "An existing room category awaiting final fact and photography verification.",
    mediaId: "double-executive-main",
  },
  {
    id: "superior",
    name: hotelFacts.rooms.superior.name,
    href: hotelFacts.rooms.superior.legacyUrl,
    description: "An existing room category awaiting final fact and photography verification.",
    mediaId: "double-executive-main",
  },
  {
    id: "non-ac",
    name: hotelFacts.rooms.nonAc.name,
    href: hotelFacts.rooms.nonAc.legacyUrl,
    description: "An existing room category awaiting final fact and photography verification.",
    mediaId: "double-executive-main",
  },
] as const;
