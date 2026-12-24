"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCarouselSelection } from "./useCarouselSelection";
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
  const [viewport, api] = useEmblaCarousel({
    loop: items.length > 1,
    duration: 32,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const selected = useCarouselSelection(api);
  const { openGallery, prepareGallery } = usePhotoViewer();
  const primary = items[selected];
  return (
    <div
      className={`room-gallery ${items.length === 1 ? "room-gallery--single" : ""} ${primary.width < 600 ? "room-gallery--small-original" : ""}`}
      data-selected-photo={selected}
    >
      <div className="room-gallery__mosaic">
        <div
          className="room-gallery__slider"
          ref={viewport}
          role="region"
          aria-label={`${title} photo previews`}
          aria-roledescription="carousel"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "ArrowRight") {
              event.preventDefault();
              api?.scrollNext();
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              api?.scrollPrev();
            }
          }}
        >
          <div className="room-gallery__track">
            {items.map((photo, index) => (
              <div
                className="room-gallery__slide"
                key={photo.id}
                inert={index !== selected}
              >
                <PhotoButton
                  className={
                    index === selected
                      ? "room-gallery__primary"
                      : "room-gallery__slide-photo"
                  }
                  photo={photo}
                  items={items}
                  index={index}
                  priority={index === 0}
                  sizes="(max-width: 700px) 100vw, 70vw"
                  title={title}
                />
              </div>
            ))}
          </div>
        </div>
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
      {items.length > 1 && (
        <div className="room-gallery__inline-controls container">
          <span>Drag or swipe for another perspective</span>
          <div>
            <button
              className="circle-control"
              type="button"
              aria-label="Previous room photograph"
              onClick={() => api?.scrollPrev()}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <button
              className="circle-control"
              type="button"
              aria-label="Next room photograph"
              onClick={() => api?.scrollNext()}
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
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
              onClick={() => api?.scrollTo(index)}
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
          {items.length === 1 ? "View full screen" : "View all photographs"}
        </button>
      </div>
    </div>
  );
}
