import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy information for visitors and guests of Hotel The Suncity website.",
  alternates: { canonical: "/privacy-policy/" },
};
export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Your information"
      title="Privacy Policy"
      summary="How information submitted through this website is handled."
      sections={[
        {
          heading: "Information you provide",
          paragraphs: [
            "When you contact the hotel, we may receive your name, phone number, email address, preferred dates and the details of your stay or event enquiry.",
          ],
        },
        {
          heading: "How it is used",
          paragraphs: [
            "Information is used to respond to enquiries, support a booking or event conversation and provide requested hotel information. It is not intended to be sold as a separate product.",
          ],
        },
        {
          heading: "Booking and third-party services",
          paragraphs: [
            "Online room booking opens the hotel’s SwiftBook page. Maps, social networks and other linked services apply their own privacy terms. Review those terms before sharing information with them.",
          ],
        },
        {
          heading: "Retention and choices",
          paragraphs: [
            "Enquiry records may be retained for operational, legal and service purposes. You may contact the hotel to ask about personal information previously submitted through this website.",
          ],
        },
      ]}
    />
  );
}
