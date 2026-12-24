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
import { RoomGallery } from "./RoomGallery";
import { photosFor } from "@/content/photography";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { hotelFacts, whatsappLink } from "@/content/hotel-facts";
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
        <RoomGallery items={photosFor(room.gallery)} title={room.name} />
      </header>
      <section className="room-information section">
        <div className="container room-information__grid">
          <div>
            <p className="kicker">Settle into your stay</p>
            <h2>
              Inside the <em>{room.eyebrow} room</em>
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
                <dt>Room tariff</dt>
                <dd>{room.tariff}</dd>
              </div>
            </dl>
          </div>
          <aside className="room-reservation">
            <p className="kicker">Rates &amp; availability</p>
            <h3>
              Book your <em>stay</em>
            </h3>
            <p>
              Share your dates and guest count for a quote including taxes and
              meal options.
            </p>
            {(room.bookingName ||
              hotelFacts.booking.provider === "BookingGenie") && (
              <a
                className="button button--dark"
                href={hotelFacts.booking.url}
                target="_blank"
                rel="noreferrer"
                data-track="book_click"
                data-track-label={room.slug}
              >
                Book now <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            <a
              className="text-link rate-enquiry"
              href={whatsappLink(
                "Hello Hotel The Suncity, please share the tariff and availability for the " +
                  room.name +
                  ".",
              )}
              target="_blank"
              rel="noreferrer"
              data-track="whatsapp_click"
            >
              Ask for this rate on WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
            {room.bookingName &&
              hotelFacts.booking.provider === "SwiftBook" && (
                <small>
                  On SwiftBook, select {room.bookingName} for this room.
                </small>
              )}
            <a className="room-reservation__call" href={hotelFacts.phoneHref}>
              <Phone aria-hidden="true" />
              {hotelFacts.phone.value}
            </a>
          </aside>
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
            answer:
              room.bookingName || hotelFacts.booking.provider === "BookingGenie"
                ? "Choose Book now, select your dates and room, then check the total and cancellation terms before confirming. If your dates are unavailable, our reservations team can help."
                : "Call or message reservations with your dates and guest count. The hotel will confirm the Standard Non-AC rate and availability.",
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
