import { BookingCTA } from "@/components/BookingCTA";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { guestServices, services } from "@/content/site-content";

export function ServicesIndex() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="More than a stay"
        title="Weddings, events"
        italic="& dining"
        description="Wedding and event spaces, focused meeting rooms, hotel dining and the everyday support that makes a stay feel easy."
        image="/images/property-archive/banquet-hall-perspective.jpg"
        cta={{
          label: "Plan an occasion",
          href: "/our-services/banquet-hall-bhubaneswar/#enquire",
        }}
      />
      <section className="index-intro section">
        <div className="container index-intro__grid">
          <div>
            <p className="kicker">
              <span />
              Plan an event
            </p>
            <h2>
              Find the <em>right space</em>
            </h2>
          </div>
          <div className="prose-block">
            <p>
              Choose a venue for your ceremony, party or business meeting. Share your dates and guest count with the team to discuss room layouts, meals and accommodation.
            </p>
          </div>
        </div>
      </section>
      <section className="service-index section section--cream">
        <div className="container service-index__grid">
          {services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={index}
              featured={index === 0 || index === 1}
            />
          ))}
        </div>
      </section>
      <section className="guest-services section" id="guest-services">
        <div className="container">
          <div className="section-intro">
            <p className="kicker">
              <span />
              During your stay
            </p>
            <h2>
              The practical details,
              <br />
              <em>thoughtfully covered.</em>
            </h2>
          </div>
          <div className="guest-services__grid">
            {guestServices.map((item, index) => (
              <article key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <BookingCTA event />
    </main>
  );
}
