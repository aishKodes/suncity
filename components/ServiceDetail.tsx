import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "./BookingCTA";
import { SunMark } from "./BrandMark";
import { FAQSection } from "./FAQSection";
import { JsonLd } from "./JsonLd";
import { PhotoGallery } from "./PhotoGallery";
import { BanquetShowcase } from "./BanquetShowcase";
import { photosFor } from "@/content/photography";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { VenueQuoteForm } from "./VenueQuoteForm";
import { hotelFacts } from "@/content/hotel-facts";
import { services, type Service } from "@/content/site-content";

export function ServiceDetail({ service }: { service: Service }) {
  const isRestaurant = service.slug === "restaurant";
  const isBanquet = service.slug === "banquet-hall-bhubaneswar";
  return (
    <main id="main-content">
      <JsonLd
        data={
          isRestaurant
            ? {
                "@context": "https://schema.org",
                "@type": "Restaurant",
                name: service.name,
                url: `https://hotelthesuncity.com${service.href}`,
                telephone: hotelFacts.phone.value,
                containedInPlace: {
                  "@id": "https://hotelthesuncity.com/#hotel",
                },
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Patrapada",
                  addressLocality: "Bhubaneswar",
                  addressRegion: "Odisha",
                  postalCode: "751019",
                  addressCountry: "IN",
                },
              }
            : {
                "@context": "https://schema.org",
                "@type": "Service",
                name: service.name,
                url: `https://hotelthesuncity.com${service.href}`,
                image: `https://hotelthesuncity.com${service.image}`,
                provider: { "@id": "https://hotelthesuncity.com/#hotel" },
                areaServed: "Bhubaneswar",
              }
        }
      />
      {isRestaurant ? (
        <>
          <header className="dining-opening">
            <div className="container dining-opening__grid">
              <div className="dining-opening__copy">
                <p className="kicker">The Suncity / Dining</p>
                <h1>
                  Dining at
                  <br />
                  <em>The Suncity</em>
                </h1>
                <p>
                  Restaurant at Hotel The Suncity
                  <br />
                  Call for today’s menu, mealtimes and group reservations.
                </p>
                <a className="button button--dark" href={hotelFacts.phoneHref}>
                  Enquire about dining <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <div className="dining-chapter__art" aria-hidden="true">
                <div className="dining-chapter__plate">
                  <SunMark />
                  <span>THE SUNCITY</span>
                </div>
                <span className="dining-chapter__art-caption">
                  GATHER AROUND THE TABLE
                </span>
              </div>
            </div>
          </header>
          <section className="section">
            <div className="container dining-details">
              <div>
                <p className="kicker">At the table</p>
                <h2>
                  Come hungry.
                  <br />
                  <em>Stay for a chat.</em>
                </h2>
              </div>
              <div>
                <h3>Dining at the hotel.</h3>
                <p>{service.introduction}</p>
                <div className="dining-details__rows">
                  <div>
                    <span>Menus & service hours</span>
                    <a href={hotelFacts.phoneHref}>
                      Ask the hotel{" "}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                  <div>
                    <span>A meal for your group</span>
                    <Link href="/contact-us/">
                      Plan with us <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                  <div>
                    <span>Reservations</span>
                    <a href={hotelFacts.phoneHref}>{hotelFacts.phone.value}</a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <FAQSection
            items={[
              {
                question: "Can I see the menu before visiting?",
                answer:
                  "Please call the hotel for the current menu, service hours and dining availability.",
              },
              {
                question: "Can I arrange a meal for a group?",
                answer:
                  "Share your date, approximate group size and any dietary requirements with the hotel. The team will confirm suitable arrangements.",
              },
            ]}
          />
        </>
      ) : (
        <>
          <header className="event-opening">
            <div className="container event-opening__heading">
              <div>
                <nav className="breadcrumb" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span>/</span>
                  <Link href="/our-services/">Gather</Link>
                  <span>/</span>
                  <span aria-current="page">{service.name}</span>
                </nav>
                <p className="kicker kicker--light">{service.eyebrow}</p>
                <h1>{service.name}</h1>
                <p>{service.summary}</p>
              </div>
              <a
                href="#enquire"
                className="button button--light"
                data-track="venue_enquiry_start"
              >
                Begin your plans <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <BanquetShowcase
              items={photosFor([
                service.image,
                ...service.gallery.filter((src) => src !== service.image),
              ])}
              title={service.name}
              priority
            />
            {service.imageNote && (
              <p className="event-photo-note container">{service.imageNote}</p>
            )}
          </header>
          <section className="section">
            <div className="container">
              <div className="event-detail__lead">
                <div>
                  <p className="kicker">Your occasion, considered</p>
                  <h2>
                    {service.slug.includes("conference") ||
                    service.slug.includes("meeting") ? (
                      <>
                        Good ideas need
                        <br />
                        <em>room to grow.</em>
                      </>
                    ) : (
                      <>
                        All your people.
                        <br />
                        <em>One good place.</em>
                      </>
                    )}
                  </h2>
                </div>
                <div>
                  <p>{service.introduction}</p>
                  <p>{service.audience}</p>
                  <a className="text-link" href="#enquire">
                    Talk through your plans <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
              <ul className="event-highlights">
                {service.highlights.map((item, i) => (
                  <li key={item}>
                    <small>0{i + 1}</small>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section className="section section--sand">
            <div className="container">
              <div className="section-intro section-intro--spread">
                <div>
                  <p className="kicker">The space, photographed</p>
                  <h2>
                    Picture <em>the occasion.</em>
                  </h2>
                </div>
                <p>
                  {isBanquet
                    ? `Open any photo to explore all ${service.gallery.length} views of the hall and its entrance.`
                    : "Explore original photographs of the hotel’s event spaces."}{" "}
                  Our team can help you plan the seating, décor and layout.
                </p>
              </div>
              <PhotoGallery
                label={`${service.name} gallery`}
                items={photosFor(service.gallery)}
                visibleCount={isBanquet ? 5 : undefined}
              />
            </div>
          </section>
          <section className="section">
            <div className="container event-planning">
              <div>
                <p className="kicker">From an idea to an occasion</p>
                <h2>
                  Let’s make
                  <br />
                  <em>a plan.</em>
                </h2>
              </div>
              <div className="event-planning__steps">
                <article>
                  <span>01</span>
                  <div>
                    <h3>Tell us what matters.</h3>
                    <p>
                      Your date, your people, your occasion. Share a few details
                      to start the conversation.
                    </p>
                  </div>
                </article>
                <article>
                  <span>02</span>
                  <div>
                    <h3>Find the right setting.</h3>
                    <p>
                      Discuss room capacity, seating, menus, equipment and
                      arrangements. The team will confirm what is available for
                      your event.
                    </p>
                  </div>
                </article>
                <article>
                  <span>03</span>
                  <div>
                    <h3>Bring it all together.</h3>
                    <p>
                      Review the written quote, inclusions, timings and booking
                      terms before confirming your plans.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>
          <section
            className="enquiry-section section section--sand"
            id="enquire"
          >
            <div className="container enquiry-grid">
              <div className="enquiry-copy">
                <p className="kicker">An occasion starts here</p>
                <h2>
                  What are
                  <br />
                  <em>you planning?</em>
                </h2>
                <p>
                  A few details are all we need to begin. For a conversation
                  now, call the hotel directly.
                </p>
                <a className="text-link" href={hotelFacts.phoneHref}>
                  {hotelFacts.phone.value} <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
              <VenueQuoteForm />
            </div>
          </section>
          <FAQSection
            items={[
              {
                question: `How many guests can the ${service.name} accommodate?`,
                answer:
                  "Capacity depends on the specific room, seating plan and event requirements. Share your expected guest count so the hotel can confirm an appropriate arrangement.",
              },
              {
                question: "What does the venue quote include?",
                answer:
                  "The team will confirm the agreed space, timing, seating and any food, décor or equipment arrangements in your quote. Do not assume an item is included until it is confirmed.",
              },
              {
                question: "Can guests stay at the hotel as well?",
                answer:
                  "Yes, you can enquire about rooms alongside your occasion. Room availability and group arrangements are confirmed separately by reservations.",
              },
            ]}
          />
          <section className="next-room container">
            <p className="kicker">More ways to gather</p>
            <div className="stay-chapter__others">
              {services
                .filter(
                  (item) =>
                    item.slug !== service.slug && item.slug !== "restaurant",
                )
                .slice(0, 3)
                .map((item, i) => (
                  <Link key={item.slug} href={item.href}>
                    <span>0{i + 1}</span>
                    <div>
                      <h3>{item.name}</h3>
                    </div>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                ))}
            </div>
          </section>
        </>
      )}
      <BookingCTA event={!isRestaurant} />
      <StickyMobileCTA eventMode={!isRestaurant} />
    </main>
  );
}
