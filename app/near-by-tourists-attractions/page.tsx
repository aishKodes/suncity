import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "@/components/BookingCTA";
import { PageHero } from "@/components/PageHero";
import { attractions } from "@/content/site-content";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Nearby Tourist Attractions in Bhubaneswar",
  description:
    "A guide to heritage, museums, science and cultural attractions to explore while staying at Hotel The Suncity in Patrapada.",
  path: "/near-by-tourists-attractions/",
  image: "/images/originals/branding/sun-emblem.jpg",
});

export default function AttractionsPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="The Temple City"
        title="A city worth"
        italic="stepping into."
        description="Use The Suncity as your Patrapada base for Bhubaneswar’s heritage, museums, culture and living city life."
        image="/images/originals/branding/sun-emblem.jpg"
        compact
      />
      <section className="attractions section">
        <div className="container attractions__grid">
          <div className="attractions__intro">
            <p className="kicker">
              <span />
              Explore Bhubaneswar
            </p>
            <h2>
              Old stories.
              <br />
              <em>New discoveries.</em>
            </h2>
            <p>
              These are well-known city attractions rather than claims about
              exact distance. Check live maps, opening hours and official
              visitor guidance before setting out.
            </p>
          </div>
          <div className="attractions__list">
            {attractions.map((item, index) => (
              <article key={item.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="container attractions__foot">
          <Link
            className="text-link"
            href="/hotel-near-khandagiri-bhubaneswar/"
          >
            Staying near Khandagiri <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <BookingCTA />
    </main>
  );
}
