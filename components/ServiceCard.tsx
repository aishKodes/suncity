import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/site-content";

export function ServiceCard({ service, index, featured = false }: { service: Service; index: number; featured?: boolean }) {
  return (
    <article className={`service-card${featured ? " service-card--featured" : ""}`}>
      <Link className="service-card__image" href={service.href} aria-label={`Explore ${service.name}`}>
        <Image src={service.image} alt={`${service.name} at Hotel The Suncity`} fill sizes={featured ? "(max-width: 760px) 100vw, 65vw" : "(max-width: 760px) 100vw, 33vw"} />
      </Link>
      <div className="service-card__body">
        <span className="service-card__number">{String(index + 1).padStart(2, "0")}</span>
        <p className="kicker">{service.eyebrow}</p>
        <h3><Link href={service.href}>{service.name}</Link></h3>
        <p>{service.summary}</p>
        <Link className="text-link" href={service.href}>Discover more <ArrowUpRight aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
