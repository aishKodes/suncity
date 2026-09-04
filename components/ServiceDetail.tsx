import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "@/components/BookingCTA";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { VenueQuoteForm } from "@/components/VenueQuoteForm";
import { hotelFacts } from "@/content/hotel-facts";
import type { Service } from "@/content/site-content";

export function ServiceDetail({ service }: { service: Service }) {
  const isRestaurant = service.slug === "restaurant";
  const schema = {
    "@context": "https://schema.org",
    "@type": isRestaurant ? "Restaurant" : "Service",
    name: service.name,
    url: `https://hotelthesuncity.com${service.href}`,
    image: `https://hotelthesuncity.com${service.image}`,
    provider: { "@id": "https://hotelthesuncity.com/#hotel" },
    areaServed: "Bhubaneswar",
  };

  return (
    <main id="main-content">
      <JsonLd data={schema} />
      <PageHero eyebrow={service.eyebrow} title={service.name} description={service.summary} image={service.image} parent={{ label: "Services", href: "/our-services/" }} cta={{ label: isRestaurant ? "Call the hotel" : "Plan your occasion", href: isRestaurant ? hotelFacts.phoneHref : "#enquire" }} note={service.imageNote} />

      <section className="split-story section">
        <div className="container split-story__grid">
          <div><p className="kicker"><span />{isRestaurant ? "At the table" : "The experience"}</p><h2>{isRestaurant ? <>Come together<br /><em>over good food.</em></> : <>A setting shaped<br /><em>around your moment.</em></>}</h2></div>
          <div className="prose-block"><p>{service.introduction}</p><p>{service.audience}</p>{!isRestaurant && <a className="text-link" href="#enquire" data-track="venue_enquiry_start">Start planning <ArrowUpRight aria-hidden="true" /></a>}</div>
        </div>
      </section>

      <section className="editorial-gallery section section--ink" aria-label={`${service.name} gallery`}>
        <div className="container editorial-gallery__grid">
          {service.gallery.map((image, index) => <figure key={image} className={`editorial-gallery__item editorial-gallery__item--${index + 1}`}><Image src={image} alt={`${service.name} ${index + 1}`} fill sizes={index === 0 ? "(max-width: 760px) 100vw, 60vw" : "(max-width: 760px) 100vw, 40vw"} /></figure>)}
        </div>
      </section>

      <section className="feature-section section">
        <div className="container">
          <div className="section-intro"><p className="kicker"><span />At a glance</p><h2>{isRestaurant ? <>Dining at<br /><em>The Suncity.</em></> : <>Gather, celebrate<br /><em>and make it yours.</em></>}</h2></div>
          <div className="feature-list">{service.highlights.map((item, index) => <article key={item}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item}</h3></article>)}</div>
          <p className="fact-disclaimer">{isRestaurant ? "Current menus, opening times and table availability should be confirmed directly with the hotel." : "Room capacities, layouts, décor and inclusions are confirmed with the events team for each enquiry."}</p>
          <Link className="text-link" href="/our-services/">Explore every service <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>

      <FAQSection items={isRestaurant ? [
        { question: "What are the current restaurant opening times?", answer: "Please call the hotel to confirm current opening times before visiting, as operating hours were not reliably stated on the former website." },
        { question: "Can hotel guests dine at the restaurant?", answer: "The restaurant is presented by the hotel as part of its dining offering. Confirm current service and meal arrangements directly with the hotel." },
        { question: "Can I enquire about dining for a group?", answer: `Yes. Call ${hotelFacts.phone.value} and share the date and approximate group size.` },
      ] : [
        { question: `How many guests can the ${service.name} hold?`, answer: "Capacity depends on the final room, seating layout and event requirements. The events team will confirm a suitable arrangement for your enquiry." },
        { question: "Can the layout be adapted for my occasion?", answer: "The hotel discusses seating and event flow around each occasion. Share the event type, preferred date and expected guest count when enquiring." },
        { question: "Can guests also book rooms at the hotel?", answer: "The hotel has four established room categories. Room availability and group arrangements should be checked separately with the booking team." },
        { question: "How do I request a venue quote?", answer: "Use the short enquiry form on this page, call the hotel or continue the conversation on WhatsApp." },
      ]} />

      {!isRestaurant && <section className="enquiry-section section" id="enquire"><div className="container enquiry-grid"><div className="enquiry-copy"><p className="kicker"><span />Plan with us</p><h2>Tell us about<br /><em>your occasion.</em></h2><p>Share the essential details and continue the conversation with the hotel’s events team.</p><a className="text-link" href={hotelFacts.whatsappHref} target="_blank" rel="noreferrer">WhatsApp the team <ArrowUpRight aria-hidden="true" /></a></div><VenueQuoteForm /></div></section>}
      <BookingCTA event={!isRestaurant} />
      <StickyMobileCTA eventMode={!isRestaurant} />
    </main>
  );
}
