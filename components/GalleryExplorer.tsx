"use client";

import { useState } from "react";
import { PhotoGallery } from "./PhotoGallery";

const categories = [
  "All photographs",
  "Rooms",
  "Gatherings",
  "The hotel",
] as const;
type Category = (typeof categories)[number];
const items = [
  {
    src: "/images/originals/reception/reception-wide.jpg",
    alt: "Reception and lounge at The Suncity",
    category: "The hotel",
  },
  {
    src: "/images/originals/rooms/double-executive-main.jpg",
    alt: "Double Executive Room",
    category: "Rooms",
  },
  {
    src: "/images/originals/banquet/banquet-wide.jpg",
    alt: "The banquet hall",
    category: "Gatherings",
  },
  {
    src: "/images/originals/branding/sun-emblem.jpg",
    alt: "The sun emblem at reception",
    category: "The hotel",
  },
  {
    src: "/images/originals/rooms/double-superior-main.jpg",
    alt: "Double Superior Room",
    category: "Rooms",
  },
  {
    src: "/images/originals/rooms/double-premium-main.jpg",
    alt: "Double Premium Room",
    category: "Rooms",
  },
  {
    src: "/images/originals/banquet/conference-hall.jpg",
    alt: "The conference space",
    category: "Gatherings",
  },
  {
    src: "/images/originals/architecture/corridor-wide.jpg",
    alt: "Timber-lined interior corridor",
    category: "The hotel",
  },
  {
    src: "/images/originals/banquet/party-hall.jpg",
    alt: "The party hall",
    category: "Gatherings",
  },
  {
    src: "/images/originals/rooms/non-ac-main.jpg",
    alt: "The Non-AC room",
    category: "Rooms",
  },
  {
    src: "/images/originals/bathrooms/double-executive-bathroom.jpg",
    alt: "The Executive room bathroom",
    category: "Rooms",
  },
  {
    src: "/images/originals/exterior/hotel-suncity-exterior.jpg",
    alt: "The hotel exterior in Patrapada",
    category: "The hotel",
  },
  {
    src: "/images/originals/banquet/banquet-seating.jpg",
    alt: "A banquet seating arrangement",
    category: "Gatherings",
  },
];

export function GalleryExplorer() {
  const [category, setCategory] = useState<Category>("All photographs");
  const filtered =
    category === "All photographs"
      ? items
      : items.filter((item) => item.category === category);
  return (
    <>
      <div className="gallery-filters" aria-label="Filter photographs">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <PhotoGallery
        key={category}
        items={filtered}
        label={`${category} gallery`}
      />
    </>
  );
}
