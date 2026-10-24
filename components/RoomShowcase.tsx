"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  MoveHorizontal,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { hotelFacts } from "@/content/hotel-facts";
import { photoFor, photosFor } from "@/content/photography";
import type { Room } from "@/content/site-content";
import { useCarouselSelection } from "./useCarouselSelection";
import { usePhotoViewer } from "./GalleryProvider";

export function RoomShowcase({
  rooms,
  heading = "h3",
  priority = false,
}: {
  rooms: Room[];
  heading?: "h2" | "h3";
  priority?: boolean;
}) {
  const [viewport, api] = useEmblaCarousel({
    align: "start",
    containScroll: "keepSnaps",
    duration: 40,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const selected = useCarouselSelection(api);
  const { openGallery, prepareGallery } = usePhotoViewer();
  const Heading = heading;
  useEffect(() => {
    if (!api) return;
    const navigateToHash = () => {
      const index = rooms.findIndex(
        (room) => `#${room.slug}` === window.location.hash,
      );
      if (index >= 0) api.scrollTo(index, true);
    };
    navigateToHash();
    window.addEventListener("hashchange", navigateToHash);
    return () => window.removeEventListener("hashchange", navigateToHash);
  }, [api, rooms]);
  return (
    <div className="room-showcase" data-selected-room={selected}>
      <div className="room-showcase__navigation container">
        <div
          className="room-showcase__categories"
          role="group"
          aria-label="Choose a room category"
        >
          {rooms.map((room, index) => (
            <button
              key={room.slug}
              type="button"
              aria-pressed={selected === index}
              onClick={() => api?.scrollTo(index)}
            >
              <small>0{index + 1}</small>
              {room.name}
            </button>
          ))}
        </div>
        <div className="room-showcase__controls">
          <span aria-live="polite">
            0{selected + 1} / 0{rooms.length}
          </span>
          <button
            className="circle-control"
            type="button"
            aria-label="Previous room category"
            disabled={selected === 0}
            onClick={() => api?.scrollPrev()}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <button
            className="circle-control"
            type="button"
            aria-label="Next room category"
            disabled={selected === rooms.length - 1}
            onClick={() => api?.scrollNext()}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        className="room-showcase__viewport"
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label="Photographic room collection"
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
        <div className="room-showcase__track">
          {rooms.map((room, index) => {
            const photo = photoFor(room.image);
            return (
              <article
                className={`room-showcase__slide ${selected === index ? "is-selected" : ""} ${photo.width < 600 ? "room-showcase__slide--small-original" : ""}`}
                key={room.slug}
                id={room.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${rooms.length}: ${room.name}`}
              >
                <button
                  className="room-showcase__photo"
                  type="button"
                  onPointerEnter={prepareGallery}
                  onFocus={prepareGallery}
                  onClick={(event) =>
                    openGallery(
                      { items: photosFor(room.gallery), title: room.name },
                      event.currentTarget,
                    )
                  }
                  aria-label={`View ${room.name} photographs`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 700px) 88vw, 77vw"
                    loading={priority && index === 0 ? "eager" : "lazy"}
                    fetchPriority={priority && index === 0 ? "high" : undefined}
                    draggable={false}
                    style={{
                      objectPosition: `${photo.focal.x}% ${photo.focal.y}%`,
                    }}
                  />
                  <span className="room-showcase__image-count">
                    01 / {String(room.gallery.length).padStart(2, "0")}{" "}
                    photographs
                  </span>
                  <span className="room-showcase__expand">
                    <Expand aria-hidden="true" />
                    <span>Step inside</span>
                  </span>
                </button>
                <div className="room-showcase__information">
                  <div>
                    <p className="kicker">
                      0{index + 1} / {room.eyebrow}
                    </p>
                    <Heading>
                      <Link href={room.href}>{room.name}</Link>
                    </Heading>
                    <p>{room.summary}</p>
                  </div>
                  <div className="room-showcase__facts">
                    <dl>
                      <div>
                        <dt>Bed</dt>
                        <dd>{room.bed}</dd>
                      </div>
                      <div>
                        <dt>Occupancy</dt>
                      <dd>Confirm with reservations</dd>
                      </div>
                      <div>
                        <dt>Comforts</dt>
                        <dd>{room.features.slice(0, 3).join(" · ")}</dd>
                      </div>
                    </dl>
                    <div className="room-showcase__actions">
                      <Link className="text-link" href={room.href}>
                        Explore the room <ArrowUpRight aria-hidden="true" />
                      </Link>
                      <a
                        className="button button--dark"
                        href={
                          room.bookingName
                            ? hotelFacts.booking.url
                            : hotelFacts.phoneHref
                        }
                        target={room.bookingName ? "_blank" : undefined}
                        rel={room.bookingName ? "noreferrer" : undefined}
                        data-track={
                          room.bookingName ? "book_click" : "call_click"
                        }
                        data-track-label={room.slug}
                      >
                        {room.bookingName
                          ? "Check availability"
                          : "Enquire about this room"}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="room-showcase__foot container">
        <p>
          <MoveHorizontal aria-hidden="true" />
          <span>Drag or swipe to find your room.</span>
        </p>
        <span>
          Exact room area, occupancy and inclusions are confirmed by
          reservations.
        </span>
      </div>
    </div>
  );
}
