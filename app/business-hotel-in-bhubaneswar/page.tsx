import type { Metadata } from "next";
import { GrowthLanding, type GrowthPage } from "@/components/GrowthLanding";
import { pageMetadata } from "@/content/metadata";
const page: GrowthPage = {
  eyebrow: "Work, meet, reset",
  title: "Business Hotel in Bhubaneswar",
  description:
    "Bring business stays, focused meetings, presentations and company gatherings together at Hotel The Suncity in Patrapada.",
  image: "/images/originals/banquet/conference-hall.jpg",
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
        "Yes. Meeting rooms and a conference hall are both listed among the hotel’s established offerings.",
    },
    {
      question: "Are meeting capacities published?",
      answer:
        "Not yet. Conflicting legacy information was removed, so the hotel confirms capacity against the room layout and event brief.",
    },
    {
      question: "Can business guests book rooms directly?",
      answer:
        "Yes. Live room availability is provided through the hotel’s existing SwiftBook booking page.",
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
