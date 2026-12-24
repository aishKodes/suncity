"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { propertyPhotos, photoById } from "@/content/photography";
import { PhotoButton } from "./PhotoButton";

const chapters = [
  {
    title: "Stay",
    subtitle: "Rooms & quiet corners",
    category: "Rooms",
    photo: "executive",
    href: "/rooms/",
    action: "Discover the rooms",
  },
  {
    title: "Gather",
    subtitle: "Occasions & shared tables",
    category: "Gatherings",
    photo: "banquet-hall-perspective",
    href: "/our-services/",
    action: "Explore the spaces",
  },
  {
    title: "Explore",
    subtitle: "Architecture & everyday details",
    category: "Hotel",
    photo: "lounge",
    href: "/about-us/",
    action: "Meet The Suncity",
  },
] as const;
export function PropertyAtlas() {
  const [selected, setSelected] = useState(0);
  const chapter = chapters[selected];
  const images = propertyPhotos.filter(
    (item) => item.category === chapter.category,
  );
  const main = photoById(chapter.photo);
  const items = [main, ...images.filter((item) => item.id !== main.id)];
  return (
    <div className="property-atlas" data-selected-atlas={selected}>
      <div
        className="property-atlas__navigation"
        role="group"
        aria-label="Explore the photo atlas"
      >
        {chapters.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            <small>0{index + 1}</small>
            <span>{item.title}</span>
            <ArrowUpRight aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="property-atlas__composition" key={chapter.title}>
        <div className="property-atlas__main">
          <PhotoButton
            photo={main}
            items={items}
            title={`${chapter.title} / The Suncity photo atlas`}
            sizes="(max-width: 700px) 90vw, 60vw"
          />
        </div>
        <div className="property-atlas__aside">
          <p className="kicker">{chapter.subtitle}</p>
          <h3>
            A closer
            <br />
            <em>look inside.</em>
          </h3>
          <p>
            {items.length} photographs to explore. Open a frame and take your
            time.
          </p>
          <Link href={chapter.href} className="text-link">
            {chapter.action}
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <div className="property-atlas__thumbnails">
            {items.slice(1, 4).map((photo, i) => (
              <PhotoButton
                key={photo.id}
                photo={photo}
                items={items}
                index={i + 1}
                title={`${chapter.title} / The Suncity photo atlas`}
                sizes="(max-width: 700px) 26vw, 11vw"
                showIcon={false}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
