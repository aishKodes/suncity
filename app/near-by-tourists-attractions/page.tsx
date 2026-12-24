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
  image: "/images/property/reception-desk.jpg",
});

export default function AttractionsPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="The Temple City"
        title="A city worth"
        italic="stepping into."
        description="Use The Suncity as your Patrapada base for Bhubaneswar’s heritage, museums, culture and living city life."
        image="/images/property/reception-desk.jpg"
        cta={{label:"Sightseeing & tour packages",href:"/sightseeing-tours/"}}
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
              Explore the city, plan a coastal excursion or continue further
              into Odisha. Check live maps, current opening hours and official
              visitor guidance before setting out.
            </p>
          </div>
          <div className="attractions__list">
            {[
              "In and around Bhubaneswar",
              "Coastal excursions",
              "Further into Odisha",
            ].map((group) => (
              <section className="destination-group" key={group}>
                <h2>{group}</h2>
                <p className="destination-group__note">
                  {group === "In and around Bhubaneswar"
                    ? "Build your own city itinerary."
                    : group === "Coastal excursions"
                      ? "Plan a separate excursion; these destinations are outside the city."
                      : "Longer journeys that call for additional travel planning."}
                </p>
                {attractions
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <article key={item.name}>
                      <span>
                        {String(attractions.indexOf(item) + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.text}</p>
                        <a
                          className="destination-map"
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name + ", Odisha")}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View on map <ArrowUpRight aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
              </section>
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
