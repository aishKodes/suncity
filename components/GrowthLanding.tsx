import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "@/components/BookingCTA";
import { FAQSection, type FAQ } from "@/components/FAQSection";
import { PageHero } from "@/components/PageHero";

export type GrowthPage = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  introTitle: React.ReactNode;
  paragraphs: string[];
  points: { title: string; text: string; href: string }[];
  faqs: FAQ[];
  event?: boolean;
};

export function GrowthLanding({ page }: { page: GrowthPage }) {
  return (
    <main id="main-content">
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        image={page.image}
        cta={{
          label: page.event ? "Plan your event" : "Explore the rooms",
          href: page.event
            ? "/our-services/banquet-hall-bhubaneswar/#enquire"
            : "/rooms/",
        }}
        note="Travel and hotel details should be checked against current maps and booking information before arrival."
      />
      <section className="split-story section">
        <div className="container split-story__grid">
          <div>
            <p className="kicker">
              <span />
              Why The Suncity
            </p>
            <h2>{page.introTitle}</h2>
          </div>
          <div className="prose-block">
            {page.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="growth-points section section--ink">
        <div className="container growth-points__grid">
          {page.points.map((point, index) => (
            <article key={point.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{point.title}</h2>
              <p>{point.text}</p>
              <Link className="text-link" href={point.href}>
                Explore <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <FAQSection items={page.faqs} />
      <BookingCTA event={page.event} />
    </main>
  );
}
