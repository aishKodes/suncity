import { PhotoButton } from "./PhotoButton";
import { photoFor, photosFor } from "@/content/photography";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/site-content";

export function ServiceCard({
  service,
  index,
  featured = false,
}: {
  service: Service;
  index: number;
  featured?: boolean;
}) {
  return (
    <article
      className={`service-card${featured ? " service-card--featured" : ""}`}
    >
      <PhotoButton
        className="service-card__image"
        photo={photoFor(service.image)}
        items={photosFor([
          service.image,
          ...service.gallery.filter((src) => src !== service.image),
        ])}
        title={
          service.slug === "restaurant"
            ? "A detail from The Suncity"
            : service.name
        }
        sizes="(max-width: 700px) 100vw, 45vw"
      />
      <div className="service-card__body">
        <span className="service-card__number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="kicker">{service.eyebrow}</p>
        <h3>
          <Link href={service.href}>{service.name}</Link>
        </h3>
        <p>{service.summary}</p>
        <Link className="text-link" href={service.href}>
          Discover more <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
