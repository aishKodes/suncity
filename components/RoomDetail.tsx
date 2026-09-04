import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingBar } from "@/components/BookingBar";
import { BookingCTA } from "@/components/BookingCTA";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { hotelFacts } from "@/content/hotel-facts";
import type { Room } from "@/content/site-content";

export function RoomDetail({ room }: { room: Room }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "HotelRoom", name: room.name, url: `https://hotelthesuncity.com${room.href}`, image: `https://hotelthesuncity.com${room.image}`, containedInPlace: { "@id": "https://hotelthesuncity.com/#hotel" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://hotelthesuncity.com/" },
        { "@type": "ListItem", position: 2, name: "Rooms", item: "https://hotelthesuncity.com/rooms/" },
        { "@type": "ListItem", position: 3, name: room.name, item: `https://hotelthesuncity.com${room.href}` },
      ] },
    ],
  };

  return (
    <main id="main-content" data-page-event="room_view" data-page-label={room.slug}>
      <JsonLd data={schema} />
      <PageHero eyebrow={room.eyebrow} title={room.name} description={room.summary} image={room.image} parent={{ label: "Rooms", href: "/rooms/" }} cta={{ label: "Check availability", href: hotelFacts.booking.url, external: true }} note={room.imageNote} />
      <div className="booking-ribbon"><BookingBar /></div>

      <section className="split-story section">
        <div className="container split-story__grid">
          <div>
            <p className="kicker"><span />Inside the room</p>
            <h2>Comfort that feels<br /><em>easy from arrival.</em></h2>
          </div>
          <div className="prose-block">
            <p>{room.introduction}</p>
            <p>Rather than repeat conflicting measurements from the former website, exact size, occupancy, inclusions and check-in arrangements are confirmed through SwiftBook or directly with the hotel team.</p>
            <a className="text-link" href={hotelFacts.booking.url} target="_blank" rel="noreferrer" data-track="book_click">View live rates <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="editorial-gallery section section--sand" aria-label={`${room.name} gallery`}>
        <div className="container editorial-gallery__grid">
          {room.gallery.map((image, index) => (
            <figure key={image} className={`editorial-gallery__item editorial-gallery__item--${index + 1}`}>
              <Image src={image} alt={`${room.name} ${index === 2 ? "bathroom" : "interior"} view`} fill sizes={index === 0 ? "(max-width: 760px) 100vw, 60vw" : "(max-width: 760px) 100vw, 40vw"} />
              <figcaption>{index === 2 ? "Bathroom detail" : "Room view"}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="feature-section section">
        <div className="container">
          <div className="section-intro"><p className="kicker"><span />Room essentials</p><h2>A considered base<br /><em>for your stay.</em></h2></div>
          <div className="feature-list">
            {room.features.map((feature, index) => <article key={feature}><span>{String(index + 1).padStart(2, "0")}</span><h3>{feature}</h3></article>)}
          </div>
          <p className="fact-disclaimer">Specific amenities, room allocation and policies can change. Please confirm what matters to your stay before booking.</p>
          <Link className="text-link" href="/rooms/">Compare all rooms <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>

      <FAQSection items={[
        { question: "How do I see the current room rate?", answer: "Use Check availability to open the hotel’s SwiftBook page, where live rates and available categories are shown before you book." },
        { question: `What is the occupancy of the ${room.name}?`, answer: "The former website contains conflicting occupancy information. Please confirm the current configuration on SwiftBook or directly with the hotel before booking." },
        { question: "Where is Hotel The Suncity?", answer: `The hotel is in Patrapada, Bhubaneswar at ${hotelFacts.address.value}.` },
        { question: "Can I speak with the hotel before booking?", answer: `Yes. Call ${hotelFacts.phone.value} to discuss a room requirement or practical stay question.` },
      ]} />

      <BookingCTA />
      <StickyMobileCTA />
    </main>
  );
}
