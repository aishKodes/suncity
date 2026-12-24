import { PhotoGallery } from "@/components/PhotoGallery";
import { photoById } from "@/content/photography";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "@/components/BookingCTA";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "About Hotel The Suncity, Bhubaneswar",
  description:
    "Discover Hotel The Suncity, a Patrapada hotel for comfortable stays, weddings, celebrations, business gatherings and dining.",
  path: "/about-us/",
  image: "/images/collection/reception-window-seating.webp",
});

export default function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Our story"
        title="About"
        italic="Hotel The Suncity"
        description="A hotel in Patrapada for city visits, weddings and business stays in Bhubaneswar."
        image="/images/collection/reception-window-seating.webp"
        cta={{ label: "Explore the rooms", href: "/rooms/" }}
      />
      <section className="split-story section">
        <div className="container split-story__grid">
          <div>
            <p className="kicker">
              <span />
              Our story
            </p>
            <h2>
              Welcome to <em>Patrapada</em>
            </h2>
          </div>
          <div className="prose-block">
            <p>
              In Patrapada, the sun above our front desk marks the start of a
              stay. Take a seat beside the lounge windows while you make plans
              for a morning at the Khandagiri caves or a day in Bhubaneswar’s
              Old Town.
            </p>
            <p>
              The same address brings families together for weddings and gives
              visiting teams a place to meet. Look for the amber-lit mural
              beside the staircase at the banquet entrance.
            </p>
          </div>
        </div>
      </section>
      <section className="about-manifesto section section--ink">
        <div className="container about-manifesto__grid">
          <PhotoGallery
            layout="collage"
            label="The Suncity’s architectural details"
            items={[
              photoById("corridor-portrait"),
              photoById("staircase-mural"),
              photoById("banquet-arrival"),
              photoById("exterior"),
            ]}
          />
          <div>
            <p className="kicker kicker--light">
              <span />
              What guides us
            </p>
            <h2>
              Stay with ease.
              <br />
              Gather with joy.
              <br />
              <em>Leave with a story.</em>
            </h2>
            <p>
              A good hotel does more than provide a room. It makes arrival
              simple, gives an occasion the right setting and helps guests feel
              connected to the city around them.
            </p>
          </div>
        </div>
      </section>
      <section className="about-pillars section">
        <div className="container">
          <div className="section-intro">
            <p className="kicker">
              <span />
              The Suncity way
            </p>
            <h2>
              Hospitality in
              <br />
              <em>three parts.</em>
            </h2>
          </div>
          <div className="feature-list">
            <article>
              <span>01</span>
              <h3>Comfort without complication</h3>
            </article>
            <article>
              <span>02</span>
              <h3>Spaces that flex around people</h3>
            </article>
            <article>
              <span>03</span>
              <h3>A genuine Patrapada base</h3>
            </article>
          </div>
          <Link className="text-link" href="/gallery/">
            See the hotel <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <BookingCTA />
    </main>
  );
}
