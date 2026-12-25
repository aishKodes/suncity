"use client";

import { useMemo } from "react";
import { photoFor } from "@/content/photography";
import { PhotoButton } from "./PhotoButton";

export type Photo = { src: string; alt: string; caption?: string };

export function PhotoGallery({
  items,
  label = "Hotel photographs",
  className = "",
  layout = "editorial",
  visibleCount,
}: {
  items: Photo[];
  label?: string;
  className?: string;
  layout?: "editorial" | "collage";
  visibleCount?: number;
}) {
  const photos = useMemo(
    () =>
      items.map((item) => ({
        ...photoFor(item.src),
        alt: item.alt,
        caption: item.caption || photoFor(item.src).caption,
      })),
    [items],
  );
  if (!photos.length) return null;
  return (
    <div
      className={`photo-gallery photo-gallery--${layout} ${className}`}
      aria-label={label}
    >
      {photos.slice(0, visibleCount ?? photos.length).map((photo, index) => (
        <figure
          key={photo.id}
          data-guest-frame={
            photo.category === "Guests"
              ? photo.height > photo.width
                ? "portrait"
                : "landscape"
              : undefined
          }
        >
          <PhotoButton
            reveal
            photo={photo}
            items={photos}
            index={index}
            sizes="(max-width: 700px) 90vw, 60vw"
            title={label}
          />
          <figcaption>
            <span>{photo.caption}</span>
            <small>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(photos.length).padStart(2, "0")}
            </small>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
