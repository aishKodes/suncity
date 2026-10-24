"use client";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { HotelPhoto } from "@/content/photography";
import { PhotoButton } from "./PhotoButton";
import { useCarouselSelection } from "./useCarouselSelection";

export function HorizontalLookbook({
  items,
  title = "A walk through The Suncity",
}: {
  items: HotelPhoto[];
  title?: string;
}) {
  const [viewport, api] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    dragFree: false,
    duration: 40,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const selected = useCarouselSelection(api);
  return (
    <div className="lookbook" data-selected-photo={selected}>
      <div className="lookbook__top container">
        <p>Take your time. Look a little closer.</p>
        <div>
          <span aria-live="polite">
            {String(selected + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="circle-control"
            aria-label="Previous lookbook photograph"
            disabled={selected === 0}
            onClick={() => api?.scrollPrev()}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className="circle-control"
            aria-label="Next lookbook photograph"
            disabled={selected === items.length - 1}
            onClick={() => api?.scrollNext()}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        ref={viewport}
        className="lookbook__viewport"
        role="region"
        aria-label={title}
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
        <div className="lookbook__track">
          {items.map((photo, index) => (
            <figure
              className={`lookbook__slide lookbook__slide--${index % 3}`}
              key={photo.id}
            >
              <PhotoButton
                photo={photo}
                items={items}
                index={index}
                sizes="(max-width: 700px) 85vw, 55vw"
                title={title}
              />
              <figcaption>
                <span>{photo.caption}</span>
                <small>0{index + 1}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
