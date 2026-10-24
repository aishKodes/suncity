import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BookingCTA } from "./BookingCTA";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { hotelFacts } from "@/content/hotel-facts";
import { rooms } from "@/content/site-content";

export function RoomsIndex() {
  return (
    <main id="main-content" className="rooms-collection">
      <header className="collection-heading container">
        <p className="kicker">The Suncity / Stay</p>
        <div>
          <h1>
            Your own
            <br />
            <em>little pause.</em>
          </h1>
          <p>
            Four room categories. One warm welcome.
            <br />
            Find your place in Bhubaneswar.
          </p>
        </div>
        <nav className="room-category-nav" aria-label="Browse room categories">
          {rooms.map((room, i) => (
            <a key={room.slug} href={`#${room.slug}`}>
              <small>0{i + 1}</small>
              {room.name}
              <ArrowDown aria-hidden="true" />
            </a>
          ))}
        </nav>
      </header>
      <section className="room-stories container" aria-label="Room collection">
        {rooms.map((room, i) => (
          <article
            key={room.slug}
            id={room.slug}
            className={`room-story room-story--${i + 1}`}
          >
            <Link
              className="room-story__photo"
              href={room.href}
              aria-label={`Explore ${room.name}`}
            >
              <Image
                src={room.image}
                alt={`${room.name} photographed for the hotel’s original website`}
                fill
                sizes="(max-width: 700px) 100vw, 60vw"
                loading={i === 0 ? "eager" : undefined}
                fetchPriority={i === 0 ? "high" : undefined}
              />
              <span className="photo-gallery__expand">
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
            <div className="room-story__copy">
              <span className="chapter-number">0{i + 1}</span>
              <p className="kicker">{room.eyebrow}</p>
              <h2>{room.name}</h2>
              <p>{room.summary}</p>
              <ul>
                {room.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link className="text-link" href={room.href}>
                Explore this room <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="room-comparison section section--sand">
        <div className="container">
          <div className="section-intro section-intro--spread">
            <div>
              <p className="kicker">A thoughtful choice</p>
              <h2>
                Find your
                <br />
                <em>kind of stay.</em>
              </h2>
            </div>
            <p>
              Tell us your dates, guest count and the details that matter to
              you. Reservations can help you choose.
            </p>
          </div>
          <div className="comparison-scroll">
            <table>
              <caption>Room categories at a glance</caption>
              <thead>
                <tr>
                  <th scope="col">Room category</th>
                  <th scope="col">Bed</th>
                  <th scope="col">Climate</th>
                  <th scope="col">A closer look</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room.slug}>
                    <th scope="row">
                      <Link href={room.href}>{room.name}</Link>
                    </th>
                    <td>{room.bed}</td>
                    <td>{room.climate}</td>
                    <td>
                      <Link href={room.href}>
                        Room details <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="comparison-note">
            Exact occupancy, room area, extra beds and meal inclusions are
            confirmed by reservations for your dates.
          </p>
          <a className="text-link" href={hotelFacts.phoneHref}>
            Speak with reservations <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>
      <BookingCTA />
      <StickyMobileCTA />
    </main>
  );
}
