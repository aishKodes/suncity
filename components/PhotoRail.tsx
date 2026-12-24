"use client";

import { useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import type { HotelPhoto } from "@/content/photography";
import { PhotoButton } from "./PhotoButton";
import { useCarouselSelection } from "./useCarouselSelection";
import { useReducedMotion } from "./useMotionPreference";

export function PhotoRail({
  items,
  title = "The Suncity photographic collection",
  depth = false,
}: {
  items: HotelPhoto[];
  title?: string;
  depth?: boolean;
}) {
  const [viewport, api] = useEmblaCarousel({
    align: "center",
    containScroll: "keepSnaps",
    duration: 36,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const selected = useCarouselSelection(api);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!api) return;
    const update = () => {
      const amount = Math.min(1, Math.max(0, api.scrollProgress()));
      if (progress.current)
        progress.current.style.transform = `scaleX(${(1 + amount * (items.length - 1)) / items.length})`;
      if (!depth || reduced || !track.current) return;
      const center = api.rootNode().getBoundingClientRect().width / 2;
      const bounds = api.rootNode().getBoundingClientRect();
      api.slideNodes().forEach((node) => {
        const rect = node.getBoundingClientRect();
        const distance = Math.max(
          -1.6,
          Math.min(
            1.6,
            (rect.left - bounds.left + rect.width / 2 - center) / rect.width,
          ),
        );
        node.style.setProperty("--distance", String(distance));
        node.style.setProperty("--distance-abs", String(Math.abs(distance)));
      });
    };
    update();
    api.on("scroll", update).on("reInit", update);
    return () => {
      api.off("scroll", update).off("reInit", update);
    };
  }, [api, depth, items.length, reduced]);
  return (
    <div
      className={`photo-rail ${depth ? "photo-rail--depth" : ""}`}
      data-photo-rail
      data-selected-photo={selected}
      data-depth={depth && !reduced && !!api}
    >
      <div
        className="photo-rail__viewport"
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label={title}
        aria-roledescription="carousel"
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
        <div className="photo-rail__track" ref={track}>
          {items.map((photo, index) => (
            <figure
              className={`photo-rail__slide ${photo.height > photo.width ? "photo-rail__slide--portrait" : ""} ${selected === index ? "is-selected" : ""}`}
              key={photo.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${items.length}`}
            >
              <div className="photo-rail__plane">
                <PhotoButton
                  photo={photo}
                  items={items}
                  index={index}
                  title={title}
                  sizes={
                    photo.height > photo.width
                      ? "(max-width: 700px) 73vw, 35vw"
                      : "(max-width: 700px) 88vw, 66vw"
                  }
                />
                <figcaption>
                  <span>{photo.caption}</span>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
      <div className="photo-rail__footer container">
        <span className="photo-rail__hint">
          <MoveHorizontal aria-hidden="true" /> Drag to discover
        </span>
        <div className="photo-rail__progress" aria-hidden="true">
          <span ref={progress} />
        </div>
        <span className="photo-rail__counter" aria-live="polite">
          {String(selected + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
        <div className="photo-rail__arrows">
          <button
            className="circle-control"
            type="button"
            aria-label="Previous exhibition photograph"
            disabled={selected === 0}
            onClick={() => api?.scrollPrev()}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            className="circle-control"
            type="button"
            aria-label="Next exhibition photograph"
            disabled={selected === items.length - 1}
            onClick={() => api?.scrollNext()}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
