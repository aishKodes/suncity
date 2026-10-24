import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BookingBar } from "@/components/BookingBar";
import { BookingCTA } from "@/components/BookingCTA";
import { SunMark } from "@/components/BrandMark";
import { CinematicHero } from "@/components/CinematicHero";
import { BanquetShowcase } from "@/components/BanquetShowcase";
import { RoomShowcase } from "@/components/RoomShowcase";
import { HorizontalLookbook } from "@/components/HorizontalLookbook";
import { StickyVisualStory } from "@/components/StickyVisualStory";
import { JsonLd } from "@/components/JsonLd";
import { SolarSculpture } from "@/components/SolarSculpture";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { hotelFacts } from "@/content/hotel-facts";
import { rooms } from "@/content/site-content";
import { banquetPhotos, lookbookPhotos } from "@/content/photography";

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

      <CinematicHero />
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
        </div>
        <div className="arrival-story__signature container">
          <SolarSculpture />
          <span>
            The Suncity
            <br />
            <em>An architectural study of warmth.</em>
          </span>
          <span className="arrival-story__signature-line" />
        </div>
        <StickyVisualStory />
      </section>

      <section className="stay-chapter section section--sand" id="stay">
        <div className="container">
          <div className="section-meta">
            <p className="kicker">02 / The room collection</p>
            <Link className="text-link" href="/rooms/">
              Explore all rooms <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="stay-chapter__title">
            <h2>
              Close the door.
              <br />
              <em>Find your quiet.</em>
            </h2>
            <p>
              Four ways to stay.
              <br />
              Your own little pause
              <br />
              in Bhubaneswar.
            </p>
          </div>
        </div>
        <RoomShowcase rooms={rooms} />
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
        </div>
        <BanquetShowcase
          items={banquetPhotos}
          title="The Suncity banquet spaces"
        />
        <div className="container gather-chapter__foot">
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
            <Link href="/our-services/banquet-hall-bhubaneswar/#enquire">
              Begin your plans <ArrowUpRight aria-hidden="true" />
            </Link>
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

      <section className="property-lookbook section section--sand">
        <div className="container">
          <div className="section-meta">
            <p className="kicker">05 / The property, in frames</p>
            <Link href="/gallery/" className="text-link">
              The complete gallery <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="section-intro">
            <h2>
              A walk through.
              <br />
              <em>A closer look.</em>
            </h2>
          </div>
        </div>
        <HorizontalLookbook items={lookbookPhotos} />
      </section>
      <section className="city-chapter section section--sand">
        <div className="container">
          <div className="section-meta">
            <p className="kicker">06 / Beyond the door</p>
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
