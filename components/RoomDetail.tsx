import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowLeft,
  BedDouble,
  Snowflake,
  Phone,
} from "lucide-react";
import { BookingCTA } from "./BookingCTA";
import { FAQSection } from "./FAQSection";
import { JsonLd } from "./JsonLd";
import { PhotoGallery } from "./PhotoGallery";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { hotelFacts } from "@/content/hotel-facts";
import { rooms, type Room } from "@/content/site-content";

export function RoomDetail({ room }: { room: Room }) {
  const index = rooms.findIndex((item) => item.slug === room.slug);
  const next = rooms[(index + 1) % rooms.length];
  return (
    <main
      id="main-content"
      data-page-event="room_view"
      data-page-label={room.slug}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "HotelRoom",
              name: room.name,
              url: `https://hotelthesuncity.com${room.href}`,
              image: `https://hotelthesuncity.com${room.image}`,
              containedInPlace: { "@id": "https://hotelthesuncity.com/#hotel" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://hotelthesuncity.com/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Rooms",
                  item: "https://hotelthesuncity.com/rooms/",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: room.name,
                  item: `https://hotelthesuncity.com${room.href}`,
                },
              ],
            },
          ],
        }}
      />
      <header className="room-opening">
        <div className="room-opening__title container">
          <Link className="back-link" href="/rooms/">
            <ArrowLeft aria-hidden="true" />
            The room collection
          </Link>
          <div>
            <p className="kicker">
              0{index + 1} / {room.eyebrow}
            </p>
            <h1>{room.name}</h1>
          </div>
        </div>
        <div
          className={`room-opening__image ${room.slug === "double-premium-rooms" ? "room-opening__image--contained" : ""}`}
        >
          <Image
            src={room.image}
            alt={`${room.name} at Hotel The Suncity`}
            fill
            loading="eager"
            fetchPriority="high"
            sizes={room.slug === "double-premium-rooms" ? "600px" : "100vw"}
          />
          <span>THE SUNCITY / BHUBANESWAR</span>
        </div>
      </header>
      <section className="room-information section">
        <div className="container room-information__grid">
          <div>
            <p className="kicker">Settle into your stay</p>
            <h2>
              {room.slug === "non-ac-rooms" ? (
                <>
                  Simple comforts.
                  <br />
                  <em>Your city base.</em>
                </>
              ) : (
                <>
                  A door closes.
                  <br />
                  <em>The day slows.</em>
                </>
              )}
            </h2>
            <p className="room-information__intro">{room.introduction}</p>
            <dl className="room-specifications">
              <div>
                <dt>
                  <BedDouble aria-hidden="true" />
                  Bedding
                </dt>
                <dd>{room.bed}</dd>
              </div>
              <div>
                <dt>
                  <Snowflake aria-hidden="true" />
                  Room climate
                </dt>
                <dd>{room.climate}</dd>
              </div>
              <div>
                <dt>Guests & dimensions</dt>
                <dd>Confirmed by reservations for your stay</dd>
              </div>
            </dl>
          </div>
          <aside className="room-reservation">
            <p className="kicker">Make it your room</p>
            <h3>
              Plan your
              <br />
              <em>arrival.</em>
            </h3>
            <p>
              {room.bookingName ? (
                <>
                  On SwiftBook, choose <strong>{room.bookingName}</strong> for
                  your dates. Review the room and rate plan before confirming.
                </>
              ) : (
                "For the Non-AC category, contact reservations to confirm current availability and the room configuration."
              )}
            </p>
            <a
              className="button button--dark"
              href={
                room.bookingName ? hotelFacts.booking.url : hotelFacts.phoneHref
              }
              target={room.bookingName ? "_blank" : undefined}
              rel={room.bookingName ? "noreferrer" : undefined}
              data-track={room.bookingName ? "book_click" : "call_click"}
              data-track-label={room.slug}
            >
              {room.bookingName
                ? "Check live availability"
                : "Enquire about this room"}{" "}
              <ArrowUpRight aria-hidden="true" />
            </a>
            <small>
              {room.bookingName
                ? "Opens the hotel’s booking partner. Select your category there; a room is reserved only after confirmation."
                : "The reservations team will confirm the available category, rate and booking terms directly."}
            </small>
            <a className="room-reservation__call" href={hotelFacts.phoneHref}>
              <Phone aria-hidden="true" />
              {hotelFacts.phone.value}
            </a>
          </aside>
        </div>
      </section>
      <section className="room-photographs section section--sand">
        <div className="container">
          <div className="section-intro section-intro--spread">
            <div>
              <p className="kicker">A closer look</p>
              <h2>
                Inside <em>the room.</em>
              </h2>
            </div>
            <p>{room.photoNote}</p>
          </div>
          <PhotoGallery
            label={`${room.name} photographs`}
            items={room.gallery.map((src, i) => ({
              src,
              alt: src.includes("bathroom")
                ? "Executive room private bathroom"
                : `${room.name} — view ${i + 1}`,
              caption: src.includes("bathroom")
                ? "The Executive bathroom"
                : "The room, photographed",
            }))}
          />
          {room.panorama && (
            <a
              className="text-link"
              href={room.panorama.url}
              target="_blank"
              rel="noreferrer"
            >
              {room.panorama.label}
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </section>
      <section className="room-essentials section">
        <div className="container">
          <p className="kicker">In this room</p>
          <div className="room-essentials__grid">
            <h2>
              Comfort in
              <br />
              <em>the details.</em>
            </h2>
            <ul>
              {room.features.map((feature, i) => (
                <li key={feature}>
                  <small>0{i + 1}</small>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="room-policies">
            <div>
              <h3>Before you arrive</h3>
              <p>
                Confirm guest count, bed configuration, check-in and check-out
                times with reservations. Early arrival and extra bedding are
                subject to the hotel’s confirmation.
              </p>
            </div>
            <div>
              <h3>Your booking, clearly</h3>
              <p>
                Rates, taxes, meal plans and cancellation terms depend on the
                option you choose. Review the booking summary before payment.
              </p>
              <Link className="text-link" href="/cancellation-policy/">
                Booking policies <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FAQSection
        items={[
          {
            question: "How do I reserve this room?",
            answer: room.bookingName
              ? `Open Check live availability and look for ${room.bookingName} on the hotel’s SwiftBook page. If the category is not shown for your dates, contact reservations. This website does not preselect a room in the booking engine.`
              : "Call reservations to check the Non-AC category for your dates. The hotel will confirm the room, rate and booking process before you reserve.",
          },
          {
            question: "How many people can stay?",
            answer:
              "Share the number of adults and children with reservations to confirm the permitted occupancy, bedding and any extra charges for your chosen room.",
          },
          {
            question: "Is breakfast included?",
            answer:
              "Inclusions depend on the rate plan. Check your booking summary for meals, taxes and cancellation terms before confirming.",
          },
        ]}
      />
      <section className="next-room container">
        <p className="kicker">Another way to stay</p>
        <Link href={next.href}>
          <h2>{next.name}</h2>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
      <BookingCTA />
      <StickyMobileCTA />
    </main>
  );
}
