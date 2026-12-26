import { HomeOverview } from "@/components/HomeOverview";
import type { Metadata } from "next";
import { BookingBar } from "@/components/BookingBar";
import { CinematicHero } from "@/components/CinematicHero";
import { JsonLd } from "@/components/JsonLd";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { hotelFacts } from "@/content/hotel-facts";

export const metadata: Metadata = {
  title: {
    absolute: "Hotel The Suncity | Rooms, Weddings & Tours in Bhubaneswar",
  },
  description:
    "A warm welcome in Patrapada, Bhubaneswar. Explore The Suncity’s rooms, wedding and event spaces, meetings and dining. Book direct or plan an Odisha tour.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Hotel",
          "@id": "https://hotelthesuncity.com/#hotel",
          name: hotelFacts.name,
          url: "https://hotelthesuncity.com/",
          telephone: [hotelFacts.phone.value, hotelFacts.reception.value],
          email: hotelFacts.emails.map((email) => email.value),
          hasMap: hotelFacts.directionsUrl,
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Beside HDFC Bank, NH-5, opposite Sani Mandir, Patrapada",
            addressLocality: "Bhubaneswar",
            addressRegion: "Odisha",
            postalCode: "751019",
            addressCountry: "IN",
          },
          image:
            "https://hotelthesuncity.com/images/property/reception-arrival.jpg",
          sameAs: [
            hotelFacts.tripadvisor,
            hotelFacts.social.facebook,
            hotelFacts.social.x,
            hotelFacts.social.youtube,
          ],
        }}
      />

      <CinematicHero />
      <BookingBar />
      <HomeOverview />
      <StickyMobileCTA rateMode />
    </main>
  );
}
