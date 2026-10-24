import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Website and booking terms for Hotel The Suncity, Bhubaneswar.",
  alternates: { canonical: "/terms-conditions/" },
};
export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Using this website"
      title="Terms & Conditions"
      summary="Important information about website content, availability and reservations."
      sections={[
        {
          heading: "Website information",
          paragraphs: [
            "The website presents Hotel The Suncity’s accommodation, event and dining offerings. Information is prepared carefully but services, imagery, availability and operational details may change.",
          ],
        },
        {
          heading: "Rates and reservations",
          paragraphs: [
            "Room rates and live availability are provided through SwiftBook. A booking is governed by the information, payment terms and confirmation shown during that booking process.",
          ],
        },
        {
          heading: "Event enquiries",
          paragraphs: [
            "An event enquiry is a request for discussion, not a confirmed venue reservation. Dates, layouts, capacities, food, décor, pricing and inclusions must be agreed with the hotel in writing.",
          ],
        },
        {
          heading: "Responsible use",
          paragraphs: [
            "Do not misuse the website, attempt unauthorised access or submit misleading information. External links are provided for convenience and are governed by their respective operators.",
          ],
        },
      ]}
    />
  );
}
