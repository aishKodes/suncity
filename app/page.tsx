import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { BookingBar } from "@/components/BookingBar";
import { BookingCTA } from "@/components/BookingCTA";
import { JsonLd } from "@/components/JsonLd";
import { RoomCard } from "@/components/RoomCard";
import { ServiceCard } from "@/components/ServiceCard";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { hotelFacts } from "@/content/hotel-facts";
import { localPages, posts, rooms, services } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Hotel The Suncity | Stay, Gather & Celebrate in Bhubaneswar",
  description: "A welcoming hotel in Patrapada, Bhubaneswar with four room categories, wedding and event venues, meeting spaces and Brothers Dhaba restaurant.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const hotelSchema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": "https://hotelthesuncity.com/#hotel",
    name: hotelFacts.name,
    url: "https://hotelthesuncity.com/",
    telephone: hotelFacts.phone.value,
    email: hotelFacts.emails[0].value,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Besides HDFC Bank, in front of Sani Mandir, Patrapada",
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      postalCode: "751019",
      addressCountry: "IN",
    },
    image: "https://hotelthesuncity.com/images/latest/hero-exterior.webp",
    sameAs: [hotelFacts.social.facebook, hotelFacts.social.x, hotelFacts.social.youtube],
  };

  return (
    <main id="main-content">
      <JsonLd data={hotelSchema} />

      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__media">
          <Image src="/images/latest/hero-exterior.webp" alt="Hotel The Suncity campaign view at dusk" fill priority fetchPriority="high" sizes="100vw" />
        </div>
        <div className="home-hero__wash" />
        <div className="container home-hero__content">
          <p className="home-hero__eyebrow">Patrapada · Bhubaneswar</p>
          <h1 id="home-hero-title"><span>Arrive to warmth.</span><em>Stay for the story.</em></h1>
          <div className="home-hero__foot">
            <p>Thoughtful rooms, generous gatherings and the kind of welcome that makes a city feel closer.</p>
            <div className="home-hero__actions">
              <a className="button button--gold" href={hotelFacts.booking.url} target="_blank" rel="noreferrer" data-track="book_click" data-track-label="hero">Check availability <ArrowUpRight aria-hidden="true" /></a>
              <Link className="button button--ghost" href="/our-services/banquet-hall-bhubaneswar/">Plan an occasion</Link>
            </div>
          </div>
        </div>
        <a className="home-hero__scroll" href="#welcome"><ArrowDown aria-hidden="true" /><span>Discover The Suncity</span></a>
        <p className="home-hero__note">Campaign image · supplied for the new website</p>
      </section>

      <div className="booking-wrap"><BookingBar /></div>

      <section className="signature-strip" aria-label="Hotel highlights">
        <div className="container signature-strip__inner">
          <span>Comfortable rooms</span><i />
          <span>Celebration spaces</span><i />
          <span>Business gatherings</span><i />
          <span>Patrapada address</span>
        </div>
      </section>

      <section className="welcome section" id="welcome">
        <div className="container welcome__grid">
          <div className="welcome__copy">
            <p className="kicker"><span />A Bhubaneswar welcome</p>
            <h2>Made for the days<br />that <em>matter.</em></h2>
            <p>Some visits are about rest. Others are about a wedding, a meeting, family or a new chapter in the city. Hotel The Suncity brings those moments together in one warm Patrapada address.</p>
            <Link className="text-link" href="/about-us/">Meet The Suncity <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="welcome__visuals">
            <figure className="welcome__main"><Image src="/images/latest/arrival-reception.webp" alt="A warm welcome at the Hotel The Suncity reception" fill sizes="(max-width: 760px) 90vw, 45vw" /></figure>
            <figure className="welcome__detail"><Image src="/images/latest/sun-emblem.webp" alt="The Suncity sun emblem detail" fill sizes="(max-width: 760px) 42vw, 19vw" /></figure>
            <span className="welcome__monogram">S</span>
          </div>
        </div>
      </section>

      <section className="home-stay section section--cream">
        <div className="container">
          <div className="section-intro section-intro--spread">
            <div><p className="kicker"><span />Stay</p><h2>Four ways to feel<br /><em>at home.</em></h2></div>
            <div><p>Explore every room category retained from the hotel’s former website. Live rates and current configurations are always confirmed when you book.</p><Link className="text-link" href="/rooms/">View all rooms <ArrowUpRight aria-hidden="true" /></Link></div>
          </div>
          <div className="home-stay__grid">{rooms.map((room, index) => <RoomCard key={room.slug} room={room} index={index} />)}</div>
        </div>
      </section>

      <section className="celebration-feature">
        <div className="celebration-feature__media"><Image src="/images/latest/wedding-lifestyle.webp" alt="Styled wedding celebration at Hotel The Suncity" fill sizes="100vw" /></div>
        <div className="celebration-feature__veil" />
        <div className="container celebration-feature__content">
          <p className="kicker kicker--light"><span />Weddings & celebrations</p>
          <p className="celebration-feature__script">The beautiful beginning</p>
          <h2>Your moment.<br /><em>Beautifully held.</em></h2>
          <p>From the rituals of a marriage mandap to the energy of a full reception, create a celebration with space for every part of the story.</p>
          <Link className="button button--gold" href="/our-services/marriage-mandap-bhubaneswar/">Explore weddings <ArrowUpRight aria-hidden="true" /></Link>
          <span className="visual-note">Styled wedding image supplied for the new website.</span>
        </div>
      </section>

      <section className="home-services section">
        <div className="container">
          <div className="section-intro section-intro--spread">
            <div><p className="kicker"><span />Gather & dine</p><h2>Every occasion<br /><em>has its room.</em></h2></div>
            <div><p>Six distinct offerings—from grand celebrations to focused meetings and meals around a shared table.</p><Link className="text-link" href="/our-services/">Explore every service <ArrowUpRight aria-hidden="true" /></Link></div>
          </div>
          <div className="home-services__grid">{services.slice(1).map((service, index) => <ServiceCard key={service.slug} service={service} index={index + 1} featured={index === 0} />)}</div>
        </div>
      </section>

      <section className="design-story section section--ink">
        <div className="container">
          <div className="design-story__headline"><p className="kicker kicker--light"><span />A sense of place</p><h2>Warm wood.<br />Quiet light.<br /><em>A golden welcome.</em></h2></div>
          <div className="design-story__mosaic">
            <figure className="design-story__one"><Image src="/images/latest/buddha-stairwell.webp" alt="Buddha artwork and warm-lit staircase at The Suncity" fill sizes="(max-width: 760px) 100vw, 48vw" /></figure>
            <figure className="design-story__two"><Image src="/images/latest/13-corridor.webp" alt="Warm hotel corridor" fill sizes="(max-width: 760px) 48vw, 22vw" /></figure>
            <figure className="design-story__three"><Image src="/images/latest/15-sun-emblem-detail.webp" alt="Golden sun emblem architectural detail" fill sizes="(max-width: 760px) 48vw, 22vw" /></figure>
            <p>Designed around a palette of walnut, cream stone and sunlit gold—the details give The Suncity its unmistakable warmth.</p>
          </div>
        </div>
      </section>

      <section className="neighbourhood section">
        <div className="container neighbourhood__grid">
          <div className="neighbourhood__copy"><p className="kicker"><span />Your Bhubaneswar base</p><h2>Close to what<br /><em>brings you here.</em></h2><p>Patrapada is a practical starting point for south Bhubaneswar. Plan each journey with live maps; city traffic and routes can change.</p></div>
          <div className="neighbourhood__links">
            {Object.entries(localPages).map(([slug, page], index) => <Link key={slug} href={`/${slug}/`}><span>{String(index + 1).padStart(2, "0")}</span><strong>{page.intent}</strong><ArrowUpRight aria-hidden="true" /></Link>)}
            <Link href="/near-by-tourists-attractions/"><span>05</span><strong>Explore the city</strong><ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="journal-preview section section--cream">
        <div className="container">
          <div className="section-intro section-intro--spread"><div><p className="kicker"><span />The Suncity journal</p><h2>Notes from<br /><em>Bhubaneswar.</em></h2></div><Link className="text-link" href="/news/">Read the journal <ArrowUpRight aria-hidden="true" /></Link></div>
          <div className="journal-preview__grid">{posts.slice(0, 3).map((post) => <article key={post.path}><Link className="journal-preview__image" href={post.path} aria-label={`Read ${post.title}`}><Image src={post.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" /></Link><p>{post.category} · {post.date}</p><h3><Link href={post.path}>{post.title}</Link></h3></article>)}</div>
        </div>
      </section>

      <section className="home-location section">
        <div className="container home-location__grid">
          <div className="home-location__map"><iframe src={hotelFacts.mapEmbedUrl} title="Map showing Hotel The Suncity in Patrapada, Bhubaneswar" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
          <div className="home-location__copy"><p className="kicker"><span />Find us</p><h2>A warm arrival<br /><em>in Patrapada.</em></h2><p><MapPin aria-hidden="true" />{hotelFacts.address.value}</p><div><a className="button button--dark" href={hotelFacts.directionsUrl} target="_blank" rel="noreferrer" data-track="get_directions">Get directions <ArrowUpRight aria-hidden="true" /></a><Link className="text-link" href="/contact-us/">Contact the hotel <ArrowUpRight aria-hidden="true" /></Link></div></div>
        </div>
      </section>

      <BookingCTA />
      <StickyMobileCTA />
    </main>
  );
}
