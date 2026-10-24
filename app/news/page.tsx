import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BookingCTA } from "@/components/BookingCTA";
import { PageHero } from "@/components/PageHero";
import { posts } from "@/content/site-content";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "The Suncity Journal",
  description:
    "Ideas for stays, gatherings and exploring Bhubaneswar from Hotel The Suncity in Patrapada.",
  path: "/news/",
  image: "/images/originals/branding/sun-emblem.jpg",
});

export default function NewsPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="The Suncity journal"
        title="City notes &"
        italic="hotel stories."
        description="Useful ideas for planning a stay, gathering well and spending time in Bhubaneswar."
        image="/images/originals/branding/sun-emblem.jpg"
        compact
      />
      <section className="journal-page section">
        <div className="container journal-page__grid">
          {posts.map((post, index) => (
            <article
              key={post.path}
              className={
                index === 0 ? "journal-card journal-card--lead" : "journal-card"
              }
            >
              <Link
                className="journal-card__image"
                href={post.path}
                aria-label={`Read ${post.title}`}
              >
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 760px) 100vw, 65vw"
                      : "(max-width: 760px) 100vw, 36vw"
                  }
                />
              </Link>
              <div>
                <p>
                  {post.category} · {post.date}
                </p>
                <h2>
                  <Link href={post.path}>{post.title}</Link>
                </h2>
                <span>{post.excerpt}</span>
                <Link className="text-link" href={post.path}>
                  Read story <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <BookingCTA />
    </main>
  );
}
