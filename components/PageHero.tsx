import { PhotoButton } from "./PhotoButton";
import { photoFor } from "@/content/photography";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  italic?: string;
  description?: string;
  image: string;
  parent?: { label: string; href: string };
  cta?: { label: string; href: string; external?: boolean };
  note?: string;
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  italic,
  description,
  image,
  parent,
  cta,
  note,
  compact,
}: PageHeroProps) {
  const ctaClass = "button button--light";
  return (
    <section className={`page-hero${compact ? " page-hero--compact" : ""}`}>
      <div className="page-hero__media">
        <PhotoButton
          photo={photoFor(image)}
          priority
          sizes="(max-width: 700px) 100vw, 48vw"
        />
      </div>
      <div className="page-hero__veil" />
      <div className="container page-hero__inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {parent && (
            <>
              <span>/</span>
              <Link href={parent.href}>{parent.label}</Link>
            </>
          )}
          <span>/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <div className="page-hero__content">
          <p className="kicker kicker--light">
            <span />
            {eyebrow}
          </p>
          <h1>
            {title}
            {italic && (
              <>
                <br />
                <em>{italic}</em>
              </>
            )}
          </h1>
          {(description || cta) && (
            <div className="page-hero__foot">
              {description && <p>{description}</p>}
              {cta &&
                (cta.external ? (
                  <a
                    className={ctaClass}
                    href={cta.href}
                    target="_blank"
                    rel="noreferrer"
                    data-track="book_click"
                  >
                    {cta.label}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                ) : (
                  <Link className={ctaClass} href={cta.href}>
                    {cta.label}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                ))}
            </div>
          )}
          {note && <p className="visual-note">{note}</p>}
        </div>
      </div>
    </section>
  );
}
