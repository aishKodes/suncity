import type { Metadata } from "next";
import { GrowthLanding, type GrowthPage } from "@/components/GrowthLanding";
import { pageMetadata } from "@/content/metadata";
const page: GrowthPage = {
  eyebrow: "Work, meet, reset",
  title: "Corporate & Business Stays in Bhubaneswar",
  description:
    "Bring business stays, focused meetings, presentations and company gatherings together at Hotel The Suncity in Patrapada.",
  image: "/images/venues/hall-seating.webp",
  introTitle: (
    <>
      A clearer setting
      <br />
      <em>for the work ahead.</em>
    </>
  ),
  paragraphs: [
    "Business travel works best when the practical pieces stay simple. The Suncity combines room accommodation with dedicated conference and meeting options in one Patrapada location.",
    "Share the meeting purpose, expected group size, preferred layout and presentation needs with the hotel. The team can then discuss an appropriate room and current arrangements.",
  ],
  points: [
    {
      title: "Focused meetings",
      text: "Smaller-room options for discussions, interviews and working sessions.",
      href: "/our-services/meeting-rooms/",
    },
    {
      title: "Larger gatherings",
      text: "A conference offering for presentations, seminars and team occasions.",
      href: "/our-services/conference-hall-bhubaneswar/",
    },
    {
      title: "Stay overnight",
      text: "Four established room categories for individual or group availability enquiries.",
      href: "/rooms/",
    },
  ],
  faqs: [
    {
      question: "Does the hotel have meeting rooms?",
      answer:
        "Yes. Ask about a meeting room for a small group or our conference hall for a larger gathering.",
    },
    {
      question: "Are meeting capacities published?",
      answer:
        "Capacity depends on the seating arrangement. Send the events team your group size and preferred layout for a recommendation.",
    },
    {
      question: "Can business guests book rooms directly?",
      answer:
        "Yes. Choose Book now to see rates and availability for your dates, or contact reservations for several rooms.",
    },
  ],
};
export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: "/business-hotel-in-bhubaneswar/",
  image: page.image,
});
export default function Page() {
  return <GrowthLanding page={page} />;
}
