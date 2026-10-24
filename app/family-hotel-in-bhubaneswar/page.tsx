import type { Metadata } from "next";
import { GrowthLanding, type GrowthPage } from "@/components/GrowthLanding";
import { pageMetadata } from "@/content/metadata";
const page: GrowthPage = {
  eyebrow: "Time together",
  title: "Family Hotel in Bhubaneswar",
  description:
    "A Patrapada base for family stays, celebrations, shared meals and exploring Bhubaneswar at your own pace.",
  image: "/images/originals/reception/reception-wide.jpg",
  introTitle: (
    <>
      Space for the visit.
      <br />
      <em>Room for the memories.</em>
    </>
  ),
  paragraphs: [
    "Family trips rarely have one purpose. A visit might combine a celebration, healthcare, a campus appointment and time together in the city. The Suncity brings rooms, dining and gathering spaces under one roof.",
    "The booking team can confirm current room configuration and help with stay questions before arrival. Live maps are best for planning each day’s route.",
  ],
  points: [
    {
      title: "Rest",
      text: "Compare the hotel’s four established room categories before checking live availability.",
      href: "/rooms/",
    },
    {
      title: "Celebrate",
      text: "Plan birthdays, weddings, anniversaries and wider family occasions.",
      href: "/our-services/party-hall/",
    },
    {
      title: "Discover",
      text: "Build a relaxed city itinerary around Bhubaneswar’s heritage and culture.",
      href: "/near-by-tourists-attractions/",
    },
  ],
  faqs: [
    {
      question: "Which room is best for a family?",
      answer:
        "Exact room configuration and occupancy are being reverified. Contact the hotel with the number of adults and children before choosing a category.",
    },
    {
      question: "Can families organise a celebration?",
      answer:
        "Yes. The party hall, banquet hall and marriage mandap pages explain the hotel’s current celebration offerings.",
    },
    {
      question: "Is there hotel dining?",
      answer:
        "The hotel’s existing website identifies Brothers Dhaba as its restaurant. Confirm current service times directly before visiting.",
    },
  ],
};
export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: "/family-hotel-in-bhubaneswar/",
  image: page.image,
});
export default function Page() {
  return <GrowthLanding page={page} />;
}
