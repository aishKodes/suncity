import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { BookingBar } from "@/components/BookingBar";
import { BookingCTA } from "@/components/BookingCTA";
import { SunMark } from "@/components/BrandMark";
import { JsonLd } from "@/components/JsonLd";
import { SolarSculpture } from "@/components/SolarSculpture";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { hotelFacts } from "@/content/hotel-facts";
import { rooms } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Hotel The Suncity | The Art of Arriving in Bhubaneswar",
  description:
    "A warm welcome in Patrapada, Bhubaneswar. Explore The Suncity’s rooms, wedding and event spaces, meetings and dining. Book directly through SwiftBook.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Hotel",
          "@id": "https://hotelthesuncity.com/#hotel",
          name: hotelFacts.name,
          url: "https://hotelthesuncity.com/",
          telephone: hotelFacts.phone.value,
          email: hotelFacts.emails[0].value,
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Besides HDFC Bank, in front of Sani Mandir, Patrapada",
            addressLocality: "Bhubaneswar",
            addressRegion: "Odisha",
            postalCode: "751019",
            addressCountry: "IN",
          },
          image:
            "https://hotelthesuncity.com/images/originals/reception/reception-wide.jpg",
          sameAs: [
            hotelFacts.social.facebook,
            hotelFacts.social.x,
            hotelFacts.social.youtube,
          ],
        }}
      />

      <section className="arrival-hero" aria-labelledby="arrival-title">
        <div className="arrival-hero__top">
          <p className="kicker">Hotel The Suncity · Odisha, India</p>
          <span>A warm welcome awaits</span>
        </div>
        <div className="arrival-hero__canvas">
          <div className="arrival-hero__copy">
            <span className="arrival-hero__edition">
              STAY / GATHER / BELONG
            </span>
            <h1 id="arrival-title">
              The art of
              <br />
              <em>arriving.</em>
            </h1>
            <div className="arrival-hero__intro">
              <p>
                Some places make you feel
                <br />
                you have arrived.
                <br />
                Welcome to The Suncity.
              </p>
              <Link className="text-link" href="/rooms/">
                Find your room <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="arrival-hero__image">
            <Image
              src="/images/originals/reception/reception-wide.jpg"
              alt="The sun emblem, timber details and daylight-filled reception at Hotel The Suncity"
              fill
              sizes="(max-width: 700px) calc(100vw - 44px), 57vw"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
            />
            <figcaption>
              <span>01 — An invitation to slow down</span>
              <span>THE SUNCITY, BHUBANESWAR</span>
            </figcaption>
          </figure>
          <SolarSculpture className="arrival-hero__sun" />
          <a className="arrival-hero__scroll" href="#arrival">
            <span>Step inside</span>
            <ArrowDown aria-hidden="true" />
          </a>
          <span className="arrival-hero__vertical">
            PATrapada · BHUBANESWAR
          </span>
        </div>
      </section>

      <BookingBar />

      <section className="arrival-story section" id="arrival">
        <div className="container">
          <div className="section-meta">
            <p className="kicker">01 / A sense of arrival</p>
            <span>Make yourself at home</span>
          </div>
          <div className="arrival-story__heading">
            <h2>
              A little warmth.
              <br />A little pause.
              <br />
              <em>A place for you.</em>
            </h2>
            <div>
              <SunMark />
              <p>
                In a city of ancient temples and new beginnings, The Suncity is
                a welcoming address for the things that bring you to
                Bhubaneswar.
              </p>
              <p>
                A room after a long journey. Family gathered for a celebration.
                Space for the next good idea. It starts here, in Patrapada.
              </p>
              <Link className="text-link" href="/about-us/">
                Our story <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="arrival-story__images">
            <figure>
              <Image
                src="/images/originals/architecture/corridor-wide.jpg"
                alt="Timber and limestone tones along the hotel’s interior corridor"
                fill
                sizes="(max-width: 700px) 100vw, 65vw"
              />
              <figcaption>A quieter rhythm, inside.</figcaption>
            </figure>
            <figure>
              <Image
                src="/images/originals/branding/sun-emblem.jpg"
                alt="The sculptural sun emblem on the hotel’s reception wall"
                fill
                sizes="(max-width: 700px) 65vw, 25vw"
              />
              <figcaption>Our welcome, in every detail.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="stay-chapter section section--sand" id="stay">
        <div className="container">
          <div className="section-meta">
            <p className="kicker">02 / The room collection</p>
            <Link className="text-link" href="/rooms/">
              All four categories <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="stay-chapter__title">
            <h2>
              Close the door.
              <br />
              <em>Find your quiet.</em>
            </h2>
            <p>
              Warm finishes. Familiar comforts.
              <br />A space to return to, whatever
              <br />
              the city has in store.
            </p>
          </div>
          <div className="stay-chapter__feature">
            <Link
              className="stay-chapter__photo"
              href={rooms[0].href}
              aria-label="Explore the room: Double Executive"
            >
              <Image
                src={rooms[0].image}
                alt="Double Executive Room with a timber headboard, writing desk and window"
                fill
                sizes="(max-width: 700px) 100vw, 65vw"
              />
              <span>
                Explore the room <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
            <div className="stay-chapter__detail">
              <span className="chapter-number">01</span>
              <p className="kicker">The featured room</p>
              <h3>
                Double <br />
                <em>Executive.</em>
              </h3>
              <p>{rooms[0].summary}</p>
              <div className="stay-chapter__spec">
                <span>Double bed</span>
                <span>Writing desk</span>
                <span>Private bathroom</span>
              </div>
              <Link className="text-link" href={rooms[0].href}>
                Inside the room <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="stay-chapter__others">
            {rooms.slice(1).map((room, i) => (
              <Link href={room.href} key={room.slug}>
                <span>0{i + 2}</span>
                <div>
                  <small>{room.eyebrow}</small>
                  <h3>{room.name}</h3>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gather-chapter section section--ink">
        <div className="container">
          <div className="section-meta">
            <p className="kicker kicker--light">
              03 / Together is a good place
            </p>
            <span>Weddings · Celebrations · Business</span>
          </div>
          <div className="gather-chapter__title">
            <h2>
              For the moments
              <br />
              that become
              <br />
              <em>memories.</em>
            </h2>
            <SunMark />
          </div>
          <figure className="gather-chapter__image">
            <Image
              src="/images/originals/banquet/banquet-wide.jpg"
              alt="The Suncity’s banquet hall with timber ceilings and event seating"
              fill
              sizes="100vw"
            />
            <figcaption>The banquet hall / Hotel The Suncity</figcaption>
            <Link
              className="image-circle-link"
              href="/our-services/banquet-hall-bhubaneswar/"
              aria-label="Explore the banquet hall"
            >
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </figure>
          <div className="gather-chapter__foot">
            <p>
              A ceremony with meaning. An evening with everyone.
              <br />A room full of ideas. Find a setting for your occasion.
            </p>
            <div>
              <Link href="/our-services/marriage-mandap-bhubaneswar/">
                Weddings & rituals <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/our-services/conference-hall-bhubaneswar/">
                Meetings & conferences <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/our-services/">
                Every gathering space <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="dining-chapter section">
        <div className="container dining-chapter__grid">
          <div className="dining-chapter__art" aria-hidden="true">
            <div className="dining-chapter__plate">
              <SunMark />
              <span>THE SUNCITY</span>
            </div>
            <span className="dining-chapter__art-caption">
              THE SIMPLE PLEASURE OF TOGETHER
            </span>
          </div>
          <div className="dining-chapter__copy">
            <p className="kicker">04 / At the table</p>
            <h2>
              Good company.
              <br />
              <em>Time to linger.</em>
            </h2>
            <p>
              Make time for a shared table. Brothers Dhaba is the restaurant
              named by the hotel, with dining enquiries welcomed directly by the
              team.
            </p>
            <p className="small-copy">
              For the current menu, service hours or a meal for your group, give
              us a call.
            </p>
            <Link className="text-link" href="/our-services/restaurant/">
              Dining at The Suncity <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="city-chapter section section--sand">
        <div className="container">
          <div className="section-meta">
            <p className="kicker">05 / Beyond the door</p>
            <span>Bhubaneswar, Odisha</span>
          </div>
          <div className="city-chapter__grid">
            <div>
              <h2>
                An ancient city.
                <br />
                <em>A new story.</em>
              </h2>
              <p>
                Temple trails and everyday discoveries. Family visits and fresh
                beginnings. Start in Patrapada, then find your own Bhubaneswar.
              </p>
              <Link className="text-link" href="/near-by-tourists-attractions/">
                Explore the city <ArrowUpRight aria-hidden="true" />
              </Link>
              <div className="city-chapter__address">
                <MapPin aria-hidden="true" />
                <p>{hotelFacts.address.value}</p>
              </div>
            </div>
            <div className="city-links">
              {[
                {
                  label: "AIIMS Bhubaneswar",
                  href: "/hotel-near-aiims-bhubaneswar/",
                },
                {
                  label: "Khandagiri & Udayagiri",
                  href: "/hotel-near-khandagiri-bhubaneswar/",
                },
                {
                  label: "SOA University",
                  href: "/hotel-near-near-soa-university-bhubaneswar/",
                },
                {
                  label: "Wonderla Bhubaneswar",
                  href: "/hotel-near-near-near-wonderla-bhubaneswar/",
                },
              ].map((item, i) => (
                <Link key={item.href} href={item.href}>
                  <small>0{i + 1}</small>
                  <span>{item.label}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
              <a
                className="city-links__directions"
                href={hotelFacts.directionsUrl}
                target="_blank"
                rel="noreferrer"
                data-track="get_directions"
              >
                Plan your arrival with live directions{" "}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <BookingCTA />
      <StickyMobileCTA />
    </main>
  );
}
