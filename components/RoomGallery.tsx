"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import { useState } from "react";
import type { HotelPhoto } from "@/content/photography";
import { PhotoButton } from "./PhotoButton";
import { usePhotoViewer } from "./GalleryProvider";

export function RoomGallery({
  items,
  title,
}: {
  items: HotelPhoto[];
  title: string;
}) {
  const [selected, setSelected] = useState(0);
  const { openGallery, prepareGallery } = usePhotoViewer();
  const primary = items[selected];
  return (
    <div
      className={`room-gallery ${items.length === 1 ? "room-gallery--single" : ""} ${primary.width < 600 ? "room-gallery--small-original" : ""}`}
      data-selected-photo={selected}
    >
      <div className="room-gallery__mosaic">
        <PhotoButton
          className="room-gallery__primary"
          photo={primary}
          items={items}
          index={selected}
          priority
          sizes={
            primary.width < 600 ? "600px" : "(max-width: 700px) 100vw, 70vw"
          }
          title={title}
        />
        {items
          .filter((_, index) => index !== selected)
          .slice(0, 2)
          .map((photo) => (
            <PhotoButton
              key={photo.id}
              className="room-gallery__secondary"
              photo={photo}
              items={items}
              index={items.indexOf(photo)}
              sizes="(max-width: 700px) 45vw, 28vw"
              title={title}
            />
          ))}
      </div>
      <div className="room-gallery__bar container">
        <div
          className="room-gallery__thumbnails"
          role="group"
          aria-label={`${title} preview photographs`}
        >
          {items.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              aria-label={`Preview ${photo.alt}`}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <Image
                src={photo.src}
                alt=""
                width={96}
                height={64}
                sizes="96px"
                draggable={false}
              />
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <span>
            {String(selected + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
          <span>{primary.caption}</span>
        </p>
        <button
          className="text-link"
          type="button"
          onPointerEnter={prepareGallery}
          onFocus={prepareGallery}
          onClick={(event) =>
            openGallery({ items, index: selected, title }, event.currentTarget)
          }
        >
          <Expand aria-hidden="true" />
          View all photographs
        </button>
      </div>
    </div>
  );
}
