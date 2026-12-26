import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Wifi,
  CarFront,
  Shirt,
  BellRing,
  Plane,
  Sparkles,
  Utensils,
  BriefcaseBusiness,
} from "lucide-react";
import { RoomShowcase } from "./RoomShowcase";
import { PhotoButton } from "./PhotoButton";
import { EventDiscovery } from "./EventDiscovery";
import { FAQSection } from "./FAQSection";
import { GuestAlbum, GuestReviews } from "./GuestReviews";
import { hotelFacts, whatsappLink } from "@/content/hotel-facts";
import { rooms } from "@/content/site-content";
import { photoById, propertyPhotos } from "@/content/photography";
import { tours, tourPath, destinations } from "@/content/tours";

const amenities = [
  [Wifi, "Guest Wi-Fi"],
  [BellRing, "Room service"],
  [Sparkles, "Housekeeping"],
  [CarFront, "Parking"],
  [Plane, "Paid airport transfers"],
  [Shirt, "Laundry"],
  [Utensils, "Restaurant"],
  [BriefcaseBusiness, "Meeting rooms"],
] as const;

const highlights = [
  "reception-window-seating",
  "room-turned-down",
  "corridor-portrait",
  "staircase-mural",
  "banquet-at-the-table",
  "conference-last-row",
  "banquet-by-window",
  "banquet-arrival",
  "banquet-dividing-mirror",
  "exterior-evening-front",
].map(photoById);

export function HomeOverview() {
  return (
    <>
      <section className="rooms-chapter section" id="stay">
        <div className="container chapter-heading">
          <div>
            <p className="kicker">Accommodation</p>
            <h2>
              Rooms at <em>The Suncity</em>
            </h2>
          </div>
          <Link className="text-link" href="/rooms/#compare">
            Compare all four rooms <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <RoomShowcase rooms={rooms} />
      </section>
      <section className="essentials container" id="amenities">
        <div>
          <h2>At the hotel</h2>
          <Link className="text-link" href="/our-services/#guest-services">
            All services <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <ul>
          {amenities.map(([Icon, name]) => (
            <li key={name}>
              <Icon aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </section>
      <section
        className="hotel-moments container"
        aria-label="Inside Hotel The Suncity"
      >
        <div className="hotel-moments__photos">
          {highlights.slice(0, 5).map((photo, index) => (
            <PhotoButton
              key={photo.id}
              photo={photo}
              items={highlights}
              index={index}
              sizes={
                index === 0
                  ? "(max-width:700px) 92vw, 46vw"
                  : "(max-width:700px) 45vw, 22vw"
              }
              title="Inside Hotel The Suncity"
              showIcon={index === 0}
            />
          ))}
        </div>
        <div className="hotel-moments__links">
          <p>
            Inside <em>The Suncity</em>
          </p>
          <Link className="text-link" href="/gallery/#photographs">
            All {propertyPhotos.length} photographs{" "}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="occasion-chapter section" id="occasions">
        <div className="container chapter-heading">
          <div>
            <p className="kicker kicker--light">Events in Bhubaneswar</p>
            <h2>
              Weddings &amp; <em>gatherings</em>
            </h2>
          </div>
          <Link className="text-link" href="/our-services/">
            Venues &amp; dining <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <EventDiscovery />
      </section>
      <section className="city-journeys section container" id="tours">
        <div className="chapter-heading">
          <div>
            <p className="kicker">Sightseeing &amp; tour packages</p>
            <h2>
              Explore <em>Odisha</em>
            </h2>
          </div>
          <Link className="text-link" href="/sightseeing-tours/">
            All {tours.length} tours &amp; custom trips{" "}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="tour-cards">
          {tours.slice(0, 3).map((tour) => (
            <Link href={tourPath(tour.id)} key={tour.id}>
              <div>
                <Image
                  src={"/images/odisha/" + tour.photo + ".webp"}
                  fill
                  sizes="(max-width:700px) 90vw, 30vw"
                  alt={destinations[tour.photo]}
                />
              </div>
              <small>{tour.duration}</small>
              <h3>
                {tour.short} <ArrowUpRight aria-hidden="true" />
              </h3>
            </Link>
          ))}
        </div>
        <Link className="photo-credit" href="/sightseeing-tours/#credits">
          Destination photo credits
        </Link>
      </section>
      <section className="stay-plans" id="offers">
        <div className="container">
          <div>
            <p className="kicker">Plan your stay</p>
            <h2>
              Seasonal <em>offers</em>
            </h2>
            <p>
              Tell us your dates and how many people are travelling.
              Reservations can check which rates, meals and seasonal offers
              apply to your stay.
            </p>
            <a
              className="text-link"
              href={whatsappLink(
                "Hello Hotel The Suncity, could you check current seasonal offers, available rooms and meal plans for my stay?",
              )}
              target="_blank"
              rel="noreferrer"
            >
              Ask about current offers <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <nav aria-label="Ways to stay">
            <Link href="/family-hotel-in-bhubaneswar/">
              Family stays <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/business-hotel-in-bhubaneswar/">
              Business travel <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/sightseeing-tours/">
              Odisha holidays <ArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>
      <GuestReviews />
      <GuestAlbum />
      <section className="location-editorial section" id="location">
        <div className="container location-editorial__grid">
          <div className="location-editorial__image">
            <PhotoButton
              photo={photoById("exterior-evening-front")}
              sizes="(max-width: 700px) 90vw, 45vw"
            />
          </div>
          <div>
            <p className="kicker">Patrapada, Bhubaneswar</p>
            <h2>
              Find <em>the hotel</em>
            </h2>
            <p>
              Look for our sun sign opposite Sani Mandir. The hotel is close to
              AIIMS Bhubaneswar, SOA University and Khandagiri.
            </p>
            <div className="location-editorial__address">
              <MapPin aria-hidden="true" />
              <p>{hotelFacts.address.value}</p>
            </div>
            <div className="location-editorial__links">
              <a
                className="button button--dark"
                href={hotelFacts.directionsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="text-link" href={hotelFacts.phoneHref}>
                <Phone aria-hidden="true" />
                Call reception
              </a>
            </div>
          </div>
        </div>
      </section>
      <FAQSection
        items={[
          {
            question: "How do I book a room?",
            answer:
              "Choose Book now to see dates, room categories and rates. For Standard Non-AC availability, call or message reservations with your dates and guest count.",
          },
          {
            question: "Can the hotel arrange airport transfers?",
            answer:
              "Yes, paid transfers can be requested in advance. Share your flight details with reception to check availability and the fare.",
          },
          {
            question: "Can I reserve a table or arrange a group meal?",
            answer:
              "Call the restaurant through reception with your preferred date, time and party size. Ask about the menu and dietary requirements before visiting.",
          },
          {
            question: "Can I plan a wedding or business event?",
            answer:
              "Yes. Choose the banquet hall, marriage mandap, conference hall or meeting rooms under Weddings & events. Share your date, guest count and preferred layout for a written proposal.",
          },
        ]}
      />
    </>
  );
}
