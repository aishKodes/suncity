import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TourEnquiry } from "@/components/TourEnquiry";
import { pageMetadata } from "@/content/metadata";
import { tours } from "@/content/tours";
import credits from "@/content/destination-credits.json";

export const metadata = pageMetadata({
  title: "Sightseeing & Tour Packages from Bhubaneswar",
  description:
    "Plan a half-day city visit, a day in Puri, a trip to Konark or a custom Odisha itinerary from Hotel The Suncity. Enquire about transport and pricing.",
  path: "/sightseeing-tours/",
  image: "/images/odisha/konark.webp",
});

export default function ToursPage() {
  return (
    <main id="main-content">
      <header className="tour-hero">
        <Image
          src="/images/odisha/chandrabhaga.webp"
          alt="Evening light over Chandrabhaga Beach on the Odisha coast"
          fill
          preload
          sizes="100vw"
        />
        <div className="container">
          <p className="kicker">From Hotel The Suncity</p>
          <h1>
            Sightseeing &amp; <em>tour packages</em>
          </h1>
          <p>
            Choose a route from Bhubaneswar and ask us to plan the journey
            around your dates.
          </p>
        </div>
      </header>
      <nav className="tour-nav container" aria-label="Sightseeing packages">
        {tours.map((t) => (
          <a key={t.id} href={"#" + t.id}>
            {t.short}
          </a>
        ))}
      </nav>
      <div className="container tour-list">
        {tours.map((tour, i) => (
          <article id={tour.id} key={tour.id} className="tour-spread">
            <div className="tour-image">
              <Image
                src={"/images/odisha/" + tour.photo + ".webp"}
                alt={tour.alt}
                fill
                sizes="(max-width:800px) 94vw, 44vw"
              />
            </div>
            <div>
              <p className="kicker">
                0{i + 1} &nbsp; / &nbsp; {tour.duration}
              </p>
              <h2>{tour.name}</h2>
              <p>{tour.summary}</p>
              <details className="route-details">
                <summary>
                  Suggested itinerary <span aria-hidden="true">+</span>
                </summary>
                <ol>
                  {tour.itinerary.map(([stop, description]) => (
                    <li key={stop}>
                      <h3>{stop}</h3>
                      <p>{description}</p>
                    </li>
                  ))}
                </ol>
                {tour.id === "bhubaneswar" && (
                  <Image
                    width={720}
                    height={405}
                    src="/images/odisha/dhauli.webp"
                    alt="The white dome of Dhauli Shanti Stupa"
                  />
                )}
                {tour.id === "konark" && (
                  <Image
                    width={720}
                    height={405}
                    src="/images/odisha/wheel.webp"
                    alt="A carved stone chariot wheel at Konark Sun Temple"
                  />
                )}
              </details>
              <p className="transport-note">{tour.transport}</p>
              <TourEnquiry name={tour.name} options={tour.options} />
            </div>
          </article>
        ))}
      </div>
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
