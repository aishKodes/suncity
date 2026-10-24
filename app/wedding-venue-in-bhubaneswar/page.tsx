import type { Metadata } from "next";
import { GrowthLanding, type GrowthPage } from "@/components/GrowthLanding";
import { pageMetadata } from "@/content/metadata";
const page: GrowthPage = {
  eyebrow: "Celebrate at The Suncity",
  title: "Wedding Venue in Bhubaneswar",
  description:
    "Plan the ceremony, reception, family gathering and guest stay at Hotel The Suncity in Patrapada, Bhubaneswar.",
  image: "/images/originals/banquet/banquet-seating.jpg",
  introTitle: (
    <>
      One celebration.
      <br />
      <em>Many beautiful moments.</em>
    </>
  ),
  paragraphs: [
    "A wedding needs more than a beautiful room. It needs a clear flow between rituals, family time, dining, the reception and the guests who are staying overnight.",
    "The Suncity’s marriage mandap and banquet offering allow those conversations to begin under one address. Every capacity, layout, inclusion and décor detail is agreed for the specific occasion.",
  ],
  points: [
    {
      title: "The ceremony",
      text: "Explore the dedicated marriage mandap offering for rituals and family traditions.",
      href: "/our-services/marriage-mandap-bhubaneswar/",
    },
    {
      title: "The reception",
      text: "See the banquet setting for receptions and larger celebration formats.",
      href: "/our-services/banquet-hall-bhubaneswar/",
    },
    {
      title: "The guest stay",
      text: "Check room options for family and travelling guests separately through the hotel.",
      href: "/rooms/",
    },
  ],
  faqs: [
    {
      question: "Can I hold the ceremony and reception at the hotel?",
      answer:
        "The hotel lists both a marriage mandap and banquet hall. Discuss the complete event flow and availability with the events team.",
    },
    {
      question: "How many wedding guests can the venue hold?",
      answer:
        "Capacity is not published until the hotel confirms the final layout. Send the expected guest count with your venue enquiry.",
    },
    {
      question: "Can wedding guests stay at The Suncity?",
      answer:
        "The hotel has four listed room categories. Group room needs and event-space availability should be discussed together with the hotel.",
    },
  ],
  event: true,
};
export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: "/wedding-venue-in-bhubaneswar/",
  image: page.image,
});
export default function Page() {
  return <GrowthLanding page={page} />;
}
