import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "./BookingCTA";
import { RoomShowcase } from "./RoomShowcase";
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
      </header>
      <RoomShowcase rooms={rooms} heading="h2" priority />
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
