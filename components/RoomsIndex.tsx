import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "./BookingCTA";
import { RoomShowcase } from "./RoomShowcase";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { hotelFacts, whatsappLink } from "@/content/hotel-facts";
import { rooms } from "@/content/site-content";

export function RoomsIndex() {
  return (
    <main id="main-content" className="rooms-collection">
      <header className="collection-heading container">
        <p className="kicker">Hotel The Suncity</p>
        <div>
          <h1>
            Rooms &amp; <em>accommodation</em>
          </h1>
          <p>
            Compare three air-conditioned room categories and our fan-cooled
            Standard room in Patrapada.
          </p>
        </div>
      </header>
      <RoomShowcase rooms={rooms} heading="h2" priority />
      <section id="compare" className="room-comparison section section--sand">
        <div className="container">
          <div className="section-intro section-intro--spread">
            <div>
              <p className="kicker">Room categories</p>
              <h2>
                Compare <em>rooms</em>
              </h2>
            </div>
            <p>
              All four room types have a double bed. Compare the details and ask
              for a rate for your dates.
            </p>
          </div>
          <div className="comparison-scroll">
            <table>
              <caption>Room categories at a glance</caption>
              <thead>
                <tr>
                  <th scope="col">Room category</th>
                  <th scope="col">In the room</th>
                  <th scope="col">Climate</th>
                  <th scope="col">Room tariff</th>
                  <th scope="col">Details</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room.slug}>
                    <th scope="row">
                      <Link href={room.href}>
                        <Image
                          width={102}
                          height={76}
                          src={room.image}
                          alt=""
                        />
                        {room.name}
                      </Link>
                    </th>
                    <td>{room.features.slice(0, 2).join(" · ")}</td>
                    <td>{room.climate}</td>
                    <td>
                      <a
                        aria-label={
                          "Request rate for " + room.name + " on WhatsApp"
                        }
                        href={whatsappLink(
                          "Hello Hotel The Suncity, please quote the nightly tariff for the " +
                            room.name +
                            ".",
                        )}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Request rate <ArrowUpRight aria-hidden="true" />
                      </a>
                    </td>
                    <td>
                      <Link
                        href={room.href}
                        aria-label={room.name + " details"}
                      >
                        Room details <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="comparison-note">
            Rate requests open WhatsApp. You can also call to check occupancy,
            extra beds and meal options.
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
