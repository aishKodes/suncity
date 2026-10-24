import type { Metadata } from "next";
import { PhotoButton } from "@/components/PhotoButton";
import { photoFor } from "@/content/photography";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { BookingCTA } from "@/components/BookingCTA";
import { JsonLd } from "@/components/JsonLd";
import { posts } from "@/content/site-content";
import { pageMetadata } from "@/content/metadata";

type Props = {
  params: Promise<{ year: string; month: string; day: string; slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => {
    const [year, month, day] = post.path.split("/").filter(Boolean);
    return { year, month, day, slug: post.slug };
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, month, day, slug } = await params;
  const path = `/${year}/${month}/${day}/${slug}/`;
  const post = posts.find((item) => item.path === path);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path,
    image: post.image,
    type: "article",
  });
}

function articleCopy(category: string) {
  if (category === "Meetings")
    return [
      [
        "Start with the purpose",
        "A productive event begins with clarity: who is coming, what needs to happen in the room and how the day should flow. Share the format with the venue team before deciding on layout or equipment.",
      ],
      [
        "Match the room to the group",
        "A focused meeting room suits conversation and decisions; a conference hall gives presentations and larger audiences more breathing room. The right choice is about the work, not simply the headcount.",
      ],
      [
        "Confirm every practical detail",
        "Ask about the final seating plan, presentation requirements, food arrangements, timing and any room needs before the event. Written confirmation keeps the day calm for hosts and guests.",
      ],
    ];
  if (category === "Design")
    return [
      [
        "A visual memory of place",
        "Art and architectural detail help a hotel feel connected to its surroundings. Material, colour and craft can turn a functional interior into something guests remember after they leave.",
      ],
      [
        "Warmth through detail",
        "At The Suncity, timber tones, cream stone, patterned light and the recurring sun motif create a recognisable visual language across shared spaces.",
      ],
      [
        "More than decoration",
        "When thoughtfully placed, art changes how people move through a hotel: it creates pauses, landmarks and moments of calm between the room, restaurant and gathering spaces.",
      ],
    ];
  if (category === "City guide")
    return [
      [
        "A city of layered histories",
        "Bhubaneswar is widely known for its temple architecture, but its identity also lives in museums, markets, contemporary neighbourhoods and the wider cultural landscape of Odisha.",
      ],
      [
        "Make time for heritage",
        "Khandagiri and Udayagiri, Dhauli and the old temple precinct offer very different ways into the city’s past. Check official hours and live travel information before each visit.",
      ],
      [
        "Travel at your own pace",
        "Choose fewer stops and leave room for local food, conversation and the unexpected. A comfortable Patrapada base makes it easier to reset between busy city days.",
      ],
    ];
  return [
    [
      "Choose a useful base",
      "Think beyond the room: consider where you need to be, how you prefer to travel and whether you will need dining, meeting or event spaces during the same visit.",
    ],
    [
      "Confirm the details that matter",
      "Live availability, room configuration and specific inclusions can change. Check the booking page and speak with the hotel directly when a particular requirement matters to your stay.",
    ],
    [
      "Leave room for Bhubaneswar",
      "A visit can combine practical commitments with heritage, food and time with family. Use live maps when planning and give yourself space to experience the city beyond the itinerary.",
    ],
  ];
}

export default async function JournalPost({ params }: Props) {
  const { year, month, day, slug } = await params;
  const path = `/${year}/${month}/${day}/${slug}/`;
  const post = posts.find((item) => item.path === path);
  if (!post) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: `${year}-${month}-${day}`,
    image: `https://hotelthesuncity.com${post.image}`,
    author: { "@type": "Organization", name: "Hotel The Suncity" },
    publisher: { "@type": "Organization", name: "Hotel The Suncity" },
    mainEntityOfPage: `https://hotelthesuncity.com${path}`,
  };
  return (
    <main id="main-content">
      <JsonLd data={schema} />
      <article className="article-page">
        <header className="article-hero">
          <div className="article-hero__media">
            <PhotoButton
              photo={photoFor(post.image)}
              priority
              sizes="(max-width: 700px) 100vw, 42vw"
            />
          </div>
          <div className="article-hero__veil" />
          <div className="container article-hero__content">
            <Link href="/news/">
              <ArrowLeft aria-hidden="true" />
              Journal
            </Link>
            <p>
              {post.category} · {post.date}
            </p>
            <h1>{post.title}</h1>
          </div>
        </header>
        <div className="container article-body">
          <p className="article-body__lead">{post.excerpt}</p>
          {articleCopy(post.category).map(([title, copy]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{copy}</p>
            </section>
          ))}
          <aside>
            <p>Planning a stay or gathering in Bhubaneswar?</p>
            <Link className="text-link" href="/contact-us/">
              Talk to The Suncity <ArrowUpRight aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </article>
      <BookingCTA />
    </main>
  );
}
