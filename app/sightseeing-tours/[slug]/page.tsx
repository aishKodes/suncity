import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/content/metadata";
import { destinations, tourPath, tours } from "@/content/tours";
import { TourEnquiry } from "@/components/TourEnquiry";
import { hotelFacts } from "@/content/hotel-facts";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return tours.map(({ id }) => ({ slug: id }));
}
function findTour(id: string) {
  return tours.find((t) => t.id === id) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const tour = findTour((await params).slug);
  return pageMetadata({
    title: tour.name.includes("Bhubaneswar")
      ? tour.name
      : tour.name + " from Bhubaneswar",
    description: tour.summary,
    path: tourPath(tour.id),
    image: "/images/odisha/" + tour.photo + ".webp",
  });
}
export default async function TourPage({ params }: Props) {
  const tour = findTour((await params).slug);
  const next = tours[(tours.indexOf(tour) + 1) % tours.length];
  return (
    <main id="main-content" className="route-page">
      <header className="route-intro" data-destination={tour.id}>
        <div className="route-intro__copy">
          <Link
            className="journey-back"
            href={"/sightseeing-tours/#" + tour.id}
          >
            <ArrowLeft aria-hidden="true" /> All Odisha tours
          </Link>
          <p className="kicker">{tour.duration} · From Bhubaneswar</p>
          <h1>{tour.name}</h1>
          <p>{tour.summary}</p>
          <a href="#enquire" className="button button--dark">
            Enquire now <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="journey-photo">
          <Image
            src={"/images/odisha/" + tour.photo + ".webp"}
            alt={destinations[tour.photo]}
            fill
            preload
            quality={85}
            sizes="(max-width:800px) 100vw, 52vw"
          />
        </div>
      </header>
      <div className="route-overview">
        <dl className="container">
          <div>
            <dt>Suggested hours</dt>
            <dd>{tour.hours}</dd>
          </div>
          <div>
            <dt>From Bhubaneswar</dt>
            <dd>{tour.distance}</dd>
          </div>
          <div>
            <dt>Travel by road</dt>
            <dd>{tour.travel}</dd>
          </div>
        </dl>
      </div>
      <div className="route-body container section">
        <div className="route-story">
          <p className="kicker">The journey</p>
          <h2>
            Suggested <em>itinerary</em>
          </h2>
          <ol>
            {tour.itinerary.map(([name, description], index) => (
              <li key={name}>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
          {tour.detailPhoto !== tour.photo && (
            <div className="journey-photo">
              <Image
                src={"/images/odisha/" + tour.detailPhoto + ".webp"}
                alt={destinations[tour.detailPhoto]}
                fill
                sizes="(max-width:900px) 90vw, 48vw"
              />
            </div>
          )}
          <h3>Transport &amp; pickup</h3>
          <p>{tour.transport}</p>
          <h3>Inclusions &amp; exclusions</h3>
          <p>
            The itinerary above is a suggested route. Your written quote will
            list the stops, pickup, return journey and services included.
          </p>
          <p>
            Allow separately for{" "}
            {tour.extra[0].toLowerCase() + tour.extra.slice(1)}, meals and
            personal expenses unless your quote includes them.
          </p>
          <p className="route-note">
            Distances and driving times are estimates from Bhubaneswar.
            Suggested hours are for planning. Check opening days, access and
            local conditions before travelling.
          </p>
          <Link className="photo-credit" href="/sightseeing-tours/#credits">
            Destination photo credits
          </Link>
        </div>
        <aside aria-label="Tour enquiries">
          <TourEnquiry name={tour.name} options={tour.options} />
          <p className="route-help">
            24×7 reservations{" "}
            <a href={hotelFacts.phoneHref}>{hotelFacts.phone.value}</a>
          </p>
        </aside>
      </div>
      <div className="container route-next">
        <Link href="/sightseeing-tours/">
          <ArrowLeft aria-hidden="true" /> All packages
        </Link>
        <Link href={tourPath(next.id)}>
          {next.short}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
