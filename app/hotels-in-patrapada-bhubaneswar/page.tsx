import type { Metadata } from "next";
import { GrowthLanding, type GrowthPage } from "@/components/GrowthLanding";
import { hotelFacts } from "@/content/hotel-facts";
import { pageMetadata } from "@/content/metadata";
const page: GrowthPage = {
  eyebrow: "Stay in south Bhubaneswar",
  title: "Hotel in Patrapada, Bhubaneswar",
  description:
    "A warm Patrapada hotel for room stays, family occasions, business gatherings and dining under one roof.",
  image: "/images/originals/exterior/hotel-suncity-exterior.jpg",
  introTitle: (
    <>
      A useful address.
      <br />
      <em>A warmer stay.</em>
    </>
  ),
  paragraphs: [
    "Patrapada can be a practical base when your visit is centred on south Bhubaneswar. The Suncity gives individual guests, families and event hosts one place to stay and gather.",
    "Rather than promise fixed journey times, the hotel encourages guests to check live routes for each destination and contact the team when a practical arrival question matters.",
  ],
  points: [
    {
      title: "Stay",
      text: "Four established categories with live availability through SwiftBook.",
      href: "/rooms/",
    },
    {
      title: "Gather",
      text: "Banquet, mandap, conference, party and meeting spaces for different occasions.",
      href: "/our-services/",
    },
    {
      title: "Explore",
      text: "A useful starting point for heritage, campus, healthcare and city visits.",
      href: "/near-by-tourists-attractions/",
    },
  ],
  faqs: [
    {
      question: "Where in Patrapada is the hotel?",
      answer: hotelFacts.address.value,
    },
    {
      question: "What room categories are listed?",
      answer:
        "Double Executive, Double Premium, Double Superior and Non-AC rooms are the four categories retained from the hotel’s existing website.",
    },
    {
      question: "Can I host an event here?",
      answer:
        "Yes. The hotel presents a marriage mandap, banquet hall, conference hall, party hall and meeting-room offering. Details are confirmed for each enquiry.",
    },
  ],
};
export const metadata: Metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: "/hotels-in-patrapada-bhubaneswar/",
  image: page.image,
});
export default function Page() {
  return <GrowthLanding page={page} />;
}
