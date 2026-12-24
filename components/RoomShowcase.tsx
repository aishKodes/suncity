"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Expand,
  BedDouble,
  Snowflake,
  MoveHorizontal,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { hotelFacts, whatsappLink } from "@/content/hotel-facts";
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
    align: "center",
    containScroll: false,
    duration: 36,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const selected = useCarouselSelection(api);
  const { openGallery, prepareGallery } = usePhotoViewer();
  const Heading = heading;
  useEffect(() => {
    if (!api) return;
    const navigate = () => {
      const index = rooms.findIndex(
        (room) => `#${room.slug}` === window.location.hash,
      );
      if (index >= 0) api.scrollTo(index, true);
    };
    navigate();
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, [api, rooms]);
  return (
    <div className="room-showcase" data-selected-room={selected}>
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
                inert={selected !== index}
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
                    sizes="(max-width: 700px) 90vw, 58vw"
                    loading={priority && index === 0 ? "eager" : "lazy"}
                    fetchPriority={priority && index === 0 ? "high" : undefined}
                    draggable={false}
                    style={{
                      objectPosition: `${photo.focal.x}% ${photo.focal.y}%`,
                    }}
                  />
                  <span className="room-showcase__image-count">
                    {room.gallery.length === 1
                      ? "View photograph"
                      : room.gallery.length + " photographs"}
                  </span>
                  <span className="room-showcase__expand">
                    <Expand aria-hidden="true" />
                    <span>View the room</span>
                  </span>
                </button>
                <div className="room-showcase__information">
                  <p className="kicker">
                    0{index + 1} / {room.eyebrow}
                  </p>
                  <Heading>
                    <Link href={room.href}>{room.name}</Link>
                  </Heading>
                  <p className="room-showcase__summary">{room.summary}</p>
                  <div className="room-showcase__facts">
                    <span>
                      <BedDouble aria-hidden="true" />
                      {room.bed}
                    </span>
                    <span>
                      <Snowflake aria-hidden="true" />
                      {room.climate}
                    </span>
                  </div>
                  <ul>
                    {room.features.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="rate-note">
                    <strong>Tariff</strong> {room.tariff}
                  </p>
                  <div className="room-showcase__actions">
                    <Link href={room.href} className="text-link">
                      Explore this room
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                    <a
                      className="button button--dark"
                      href={
                        room.bookingName ||
                        hotelFacts.booking.provider === "BookingGenie"
                          ? hotelFacts.booking.url
                          : whatsappLink(
                              "Hello Hotel The Suncity, please share the nightly rate and availability for the " +
                                room.name +
                                ".",
                            )
                      }
                      target="_blank"
                      rel="noreferrer"
                      data-track={
                        room.bookingName ||
                        hotelFacts.booking.provider === "BookingGenie"
                          ? "book_click"
                          : "whatsapp_click"
                      }
                      data-track-label={room.slug}
                    >
                      {room.bookingName ||
                      hotelFacts.booking.provider === "BookingGenie"
                        ? "Book now"
                        : "Enquire on WhatsApp"}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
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
      <div className="room-showcase__foot container">
        <p>
          <MoveHorizontal aria-hidden="true" />
          Drag or swipe to explore.
        </p>
        <span>Rates vary by date, guest count and meal plan.</span>
      </div>
    </div>
  );
}
