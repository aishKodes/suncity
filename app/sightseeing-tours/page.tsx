import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { pageMetadata } from "@/content/metadata";
import { tours, tourPath, collections, destinations } from "@/content/tours";
import credits from "@/content/destination-credits.json";

export const metadata = pageMetadata({
  title: "Explore Odisha with Hotel The Suncity – Tours & Travel Packages",
  description:
    "Explore 11 suggested tours from Bhubaneswar, including Puri, Konark, Chilika Lake and Nandankanan. Choose your dates and enquire about transport and prices.",
  path: "/sightseeing-tours/",
  image: "/images/odisha/konark.webp",
});

export default function ToursPage() {
  return (
    <main id="main-content">
      <header className="journey-cover">
        <Image
          src="/images/odisha/wheel.webp"
          alt={destinations.wheel}
          fill
          preload
          sizes="100vw"
          quality={85}
        />
        <div className="container">
          <p className="kicker">Explore Odisha with Hotel The Suncity</p>
          <h1>
            Tours &amp; <em>travel packages</em>
          </h1>
          <p>
            From the temples of Old Town to the boats on Chilika Lake, choose a
            route from Bhubaneswar and make it your own.
          </p>
        </div>
      </header>
      <nav className="route-nav container" aria-label="Sightseeing packages">
        {collections.map((c) => (
          <a key={c.id} href={"#" + c.id}>
            {c.title}
          </a>
        ))}
      </nav>
      {collections.map((c) => (
        <section key={c.id} id={c.id} className="journey-collection container">
          <div className="journey-heading">
            <h2>{c.title}</h2>
            <p>{c.note}</p>
          </div>
          <div className="journey-cards">
            {tours
              .filter((t) => t.group === c.id)
              .map((tour) => (
                <article key={tour.id} id={tour.id} className="journey-card">
                  <Link
                    className="journey-card__top"
                    href={tourPath(tour.id)}
                    prefetch={false}
                  >
                    <div className="journey-photo">
                      <Image
                        src={"/images/odisha/" + tour.photo + ".webp"}
                        alt={destinations[tour.photo]}
                        sizes={
                          tour.id === "bhubaneswar" || tour.id === "puri"
                            ? "(max-width:700px) 92vw, 45vw"
                            : "(max-width:700px) 92vw, (max-width:1100px) 45vw, 30vw"
                        }
                        fill
                      />
                    </div>
                    <small>{tour.duration}</small>
                    <h3>
                      {tour.short} <ArrowUpRight aria-hidden="true" />
                    </h3>
                  </Link>
                  <p>{tour.summary}</p>
                  <div className="journey-actions">
                    <Link
                      href={tourPath(tour.id)}
                      prefetch={false}
                      aria-label={"View itinerary for " + tour.name}
                    >
                      View itinerary
                    </Link>
                    <Link
                      href={tourPath(tour.id) + "#enquire"}
                      prefetch={false}
                      aria-label={"Enquire now about " + tour.name}
                    >
                      Enquire now <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
      <section className="tour-foot container">
        <h2>Before setting out</h2>
        <p>
          Routes are suggestions. The hotel will confirm availability, pickup,
          vehicle charges and any guide or entry fees when you enquire. Temple
          access, opening days and coastal conditions can change.
        </p>
        <Link className="text-link" href="/near-by-tourists-attractions/">
          Explore the destination guide <ArrowUpRight aria-hidden="true" />
        </Link>
        <details id="credits">
          <summary>Destination photography credits</summary>
          <p>
            Photographs from Wikimedia Commons, resized and converted to WebP.
            Display cropping varies by screen. Each image retains its linked
            licence.
          </p>
          <ul>
            {Object.values(credits).map((c) => (
              <li key={c.title}>
                <a href={c.source}>{c.title}</a> by {c.author} ·{" "}
                <a href={c.licenseUrl}>{c.lic}</a>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </main>
  );
}
