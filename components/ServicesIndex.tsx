import { BookingCTA } from "@/components/BookingCTA";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { guestServices, services } from "@/content/site-content";

export function ServicesIndex() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="More than a stay"
        title="Gather, dine"
        italic="and celebrate."
        description="Wedding and event spaces, focused meeting rooms, hotel dining and the everyday support that makes a stay feel easy."
        image="/images/latest/banquet-grand.webp"
        cta={{ label: "Plan an occasion", href: "/our-services/banquet-hall-bhubaneswar/#enquire" }}
        note="Styled event image supplied for the new website; venue arrangements are confirmed for each enquiry."
      />
      <section className="index-intro section">
        <div className="container index-intro__grid">
          <div><p className="kicker"><span />One welcoming address</p><h2>From the quiet moments<br /><em>to the grand ones.</em></h2></div>
          <div className="prose-block"><p>The Suncity moves naturally between everyday hospitality and important occasions. Explore every service carried forward from the former website, now organised around what guests and hosts actually need.</p></div>
        </div>
      </section>
      <section className="service-index section section--cream">
        <div className="container service-index__grid">
          {services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} featured={index === 0 || index === 1} />)}
        </div>
      </section>
      <section className="guest-services section">
        <div className="container">
          <div className="section-intro"><p className="kicker"><span />During your stay</p><h2>The practical details,<br /><em>thoughtfully covered.</em></h2></div>
          <div className="guest-services__grid">{guestServices.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </div>
      </section>
      <BookingCTA event />
    </main>
  );
}
